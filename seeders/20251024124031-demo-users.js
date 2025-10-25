'use strict';

const { DATE } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Users',
      [
        { "permalink": "http://cmu.edu", "name": "Mozes", "email": "madamovitch0@hatena.ne.jp", "password": "bV0~}09ADe~", "enabled": true, "deleted": true, createdAt: new Date(), updatedAt: new Date() },
        { "permalink": "https://alibaba.com", "name": "Artemis", "email": "amonkeman1@google.fr", "password": "oJ6,~(E@7ODN", "enabled": false, "deleted": false, createdAt: new Date(), updatedAt: new Date() },
        { "permalink": "https://istockphoto.com", "name": "Ingemar", "email": "itome2@sphinn.com", "password": "dQ1!%+a%tD{", "enabled": false, "deleted": false, createdAt: new Date(), updatedAt: new Date() },
        { "permalink": "https://1und1.de", "name": "Shari", "email": "sdallan3@youtu.be", "password": "uB0/%>g263O*F0r2", "enabled": false, "deleted": true, createdAt: new Date(), updatedAt: new Date() },
        { "permalink": "https://psu.edu", "name": "Vasili", "email": "vrouzet4@ezinearticles.com", "password": "bS3'_~J7_'2V!?Gc", "enabled": false, "deleted": true, createdAt: new Date(), updatedAt: new Date() },
        { "permalink": "https://wikipedia.org", "name": "Wendie", "email": "wmacmillan5@theguardian.com", "password": "rB9*+)3cP7", "enabled": false, "deleted": false, createdAt: new Date(), updatedAt: new Date() },
        { "permalink": "https://upenn.edu", "name": "Ophelia", "email": "obartlet6@aol.com", "password": "hF0|>RxX,h=ksT", "enabled": true, "deleted": true, createdAt: new Date(), updatedAt: new Date() },
        { "permalink": "https://taobao.com", "name": "Christye", "email": "cgell7@bloomberg.com", "password": "dI7}+`BQe3Y|", "enabled": false, "deleted": true, createdAt: new Date(), updatedAt: new Date() },
        {
          "permalink": "https://macromedia.com", "name": "Roanna", "email": "rastle8@lulu.com", "password": "wI8.<lp>px", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://mashable.com", "name": "Gustaf", "email": "gshellcross9@forbes.com", "password": "zW4,!nw_", "enabled": false, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://forbes.com", "name": "Blair", "email": "bpayleya@slate.com", "password": "pC8!wQ@XY3", "enabled": true, "deleted": true, createdAt: new Date(), updatedAt: new Date()
        },
        {
          "permalink": "http://disqus.com", "name": "La verne", "email": "lbraidenb@mayoclinic.com", "password": "uA8<!J5Xi", "enabled": true, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://tiny.cc", "name": "Retha", "email": "rcasollac@elpais.com", "password": "mX9`><m#'reum", "enabled": false, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://diigo.com", "name": "Fairleigh", "email": "fsmythed@samsung.com", "password": "rDeye", "enabled": false, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://e-recht24.de", "name": "Daloris", "email": "dkamenare@boston.com", "password": "pC2@s{{", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://biblegateway.com", "name": "Bambie", "email": "bcristeaf@washington.edu", "password": "iU5`_*A$&?*", "enabled": true, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://weebly.com", "name": "Elyse", "email": "esachg@hugedomains.com", "password": "tV7q3{?2wN>+", "enabled": true, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://arizona.edu", "name": "Erhart", "email": "ehowsinh@t.co", "password": "rG2|=i5gmfhb9", "enabled": false, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://simplemachines.org", "name": "Manolo", "email": "mepslyi@dedecms.com", "password": "sS6&_ivKg_XrTo", "enabled": true, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://odnoklassniki.ru", "name": "Lovell", "email": "lsteadej@webnode.com", "password": "nS8%+tlGTbVoK|<B", "enabled": false, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://yolasite.com", "name": "Eyde", "email": "ejigglek@arstechnica.com", "password": "zN6#{QpBONx(", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://google.pl", "name": "Vivianna", "email": "vbirdseyel@smh.com.au", "password": "kC0+&Okr~O", "enabled": true, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://slashdot.org", "name": "Carny", "email": "cogeaneym@rediff.com", "password": "fS1#%9{CVIG/<t", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://sina.com.cn", "name": "Bonny", "email": "bleteurtren@stanford.edu", "password": "qG6)}zyS!`", "enabled": false, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://ibm.com", "name": "Babbie", "email": "bclementeo@earthlink.net", "password": "cM9<_b$P'B1", "enabled": false, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://prweb.com", "name": "Patten", "email": "pproskep@phpbb.com", "password": "jW6%~_CuH", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://instagram.com", "name": "Nissa", "email": "ndupoyq@mozilla.org", "password": "sX4~|JsL", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://who.int", "name": "Pet", "email": "pbrugmanr@liveinternet.ru", "password": "zM5#.|v?)+", "enabled": false, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://mit.edu", "name": "Donica", "email": "dnisiuss@java.com", "password": "uA8$|4l5+?", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://un.org", "name": "Bendicty", "email": "bgrundont@nbcnews.com", "password": "qA3+}$I_s$OG((2a", "enabled": false, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://printfriendly.com", "name": "Cynthy", "email": "cmallochu@indiatimes.com", "password": "gE9'+@.t2@ZG1", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://odnoklassniki.ru", "name": "Tedi", "email": "tsmeuinv@woothemes.com", "password": "qX2+.Xl)JvSb", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://seesaa.net", "name": "Glenden", "email": "gchaddertonw@t-online.de", "password": "nX3?!1.!%PQcL%>", "enabled": false, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://ucsd.edu", "name": "Bud", "email": "bmossdalex@indiegogo.com", "password": "rU0.$e_=@2(X#", "enabled": false, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://google.com.hk", "name": "Rosabelle", "email": "rstraffordy@mozilla.org", "password": "lH3.k$$z", "enabled": false, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://globo.com", "name": "Delcina", "email": "dcasariniz@bigcartel.com", "password": "aA6`}u", "enabled": false, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://guardian.co.uk", "name": "Chelsea", "email": "ccrosse10@ocn.ne.jp", "password": "rO7*@HFgOf", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://nifty.com", "name": "Marcille", "email": "mdurek11@ovh.net", "password": "lP6).W1v", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://netscape.com", "name": "Rikki", "email": "rcleveland12@kickstarter.com", "password": "aA2>P&!=.,<", "enabled": true, "deleted": true, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "http://alexa.com", "name": "Consuelo", "email": "cmckelvey13@washington.edu", "password": "jD5?+')N@7!", "enabled": true, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          "permalink": "https://moonfruit.com", "name": "Cristie", "email": "chabbert14@mapquest.com", "password": "eU7.nKx", "enabled": false, "deleted": false, createdAt: new Date(),
          updatedAt: new Date()
        }
      ], {});
  },

  async down(queryInterface, Sequelize) {
    // queryInterface.bulkDelete(tableName, where, options)
    await queryInterface.bulkDelete('Users', null, {});



  }
};
