// Soilerr Organics shop settings. Edit the lines below on GitHub (pencil icon), then Commit changes.

// 1. Your Supabase project. The key is the PUBLISHABLE key (safe to be public). Never paste a secret key here.
var SB={
  url:'https://vxvwkeapbwgenrilwdus.supabase.co',
  key:'sb_publishable_uDnOjlqmHl0PYrYbpXkyHA_GvdoaeZD'
};

// 2. Shop settings
var SHOP={
  freeAbove:199,        // free delivery in Kharagpur above this order value (Rs)
  localFee:40,          // own delivery fee in Kharagpur below that value (Rs)
  shipBase:80,          // Shiprocket estimate for the first kg (Rs). Final charge is confirmed by you
  shipPerKg:40,         // Shiprocket estimate for each extra kg (Rs)
  codFee:50,            // cash on delivery fee outside Kharagpur (Rs)
  bulkKg:100,           // orders above this many kg go to WhatsApp
  whatsapp:'919832502297',
  upi:'swayamswain6@okaxis'                // your UPI ID, for example 'name@bank'. Leave empty to say "we will call you with details"
};
