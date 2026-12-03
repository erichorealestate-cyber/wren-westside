module.exports=(req,res)=>res.json({turnstileSiteKey:process.env.TURNSTILE_SITE_KEY||''});
