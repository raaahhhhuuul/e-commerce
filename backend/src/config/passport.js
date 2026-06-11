const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const FacebookStrategy = require('passport-facebook').Strategy;
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const { User } = require('../models');

// JWT Strategy
passport.use(new JwtStrategy({
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET || 'your-secret-key',
}, async (payload, done) => {
  try {
    const user = await User.findByPk(payload.id);
    if (user && user.isActive) {
      return done(null, user);
    }
    return done(null, false);
  } catch (error) {
    return done(error, false);
  }
}));

// Google OAuth Strategy (only if credentials are provided)
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL || '/api/auth/google/callback',
  }, async (accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails && profile.emails[0] ? profile.emails[0].value : null;
    
    // Check if user already exists with this Google ID
    let user = await User.findByProvider('google', profile.id);
    
    if (user) {
      return done(null, user);
    }

    // Check if user exists with the same email
    if (email) {
      user = await User.findOne({ where: { email } });
      
      if (user) {
        // Link Google account to existing user
        await user.update({
          provider: 'google',
          providerId: profile.id,
          avatar: profile.photos && profile.photos[0] ? profile.photos[0].value : null,
        });
        return done(null, user);
      }
    }

    // Create new user
    const displayName = profile.displayName || `${profile.name?.givenName || ''} ${profile.name?.familyName || ''}`.trim();
    const nameParts = displayName.split(' ');
    
    user = await User.create({
      firstName: nameParts[0] || 'User',
      lastName: nameParts.slice(1).join(' ') || '',
      email: email,
      provider: 'google',
      providerId: profile.id,
      avatar: profile.photos && profile.photos[0] ? profile.photos[0].value : null,
      role: 'customer',
      isEmailVerified: true,
    });

    return done(null, user);
  } catch (error) {
    return done(error, null);
  }
  }));
}

// Facebook OAuth Strategy (only if credentials are provided)
if (process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET) {
  passport.use(new FacebookStrategy({
    clientID: process.env.FACEBOOK_APP_ID,
    clientSecret: process.env.FACEBOOK_APP_SECRET,
    callbackURL: process.env.FACEBOOK_CALLBACK_URL || '/api/auth/facebook/callback',
    profileFields: ['id', 'emails', 'name', 'picture.type(large)'],
  }, async (accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails && profile.emails[0] ? profile.emails[0].value : null;
    
    // Check if user already exists with this Facebook ID
    let user = await User.findByProvider('facebook', profile.id);
    
    if (user) {
      return done(null, user);
    }

    // Check if user exists with the same email
    if (email) {
      user = await User.findOne({ where: { email } });
      
      if (user) {
        // Link Facebook account to existing user
        await user.update({
          provider: 'facebook',
          providerId: profile.id,
          avatar: profile.photos && profile.photos[0] ? profile.photos[0].value : null,
        });
        return done(null, user);
      }
    }

    // Create new user
    const displayName = profile.displayName || `${profile.name?.givenName || ''} ${profile.name?.familyName || ''}`.trim();
    const nameParts = displayName.split(' ');
    
    user = await User.create({
      firstName: nameParts[0] || 'User',
      lastName: nameParts.slice(1).join(' ') || '',
      email: email,
      provider: 'facebook',
      providerId: profile.id,
      avatar: profile.photos && profile.photos[0] ? profile.photos[0].value : null,
      role: 'customer',
      isEmailVerified: !!email,
    });

    return done(null, user);
  } catch (error) {
    return done(error, null);
  }
  }));
}

// Serialize user for session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findByPk(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;
