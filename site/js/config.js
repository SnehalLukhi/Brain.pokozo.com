// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23393188659',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'pokozo.com_reward',
        interstitial: 'pokozo.com_inter',
        anchor: 'pokozo.com_anchor', // sticks to the bottom of the screen
        bfg_top: 'pokozo.com_d1',
        bfg_quiz_home: 'pokozo.com_d2',
        bfg_quiz_start: 'pokozo.com_d2',
        bfg_result: 'pokozo.com_d3',
        bfg_content: 'pokozo.com_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
