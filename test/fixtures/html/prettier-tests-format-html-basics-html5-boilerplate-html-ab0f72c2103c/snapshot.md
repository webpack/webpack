## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,27|29,34|28,29|34,35]" attr[36,40|42,42|41,42|42,43]" open[16,44|17,21] text[44,48] open[48,54|49,53] text[54,59] attr[65,72|74,79|73,74|79,80]" open[59,81|60,64] text[81,86] attr[92,102|104,119|103,104|119,120]" attr[121,128|130,137|129,130|137,138]" open[86,139|87,91] text[139,144] open[144,151|145,150] close[151,159|153,158] text[159,164] attr[170,174|176,187|175,176|187,188]" attr[189,196|198,198|197,198|198,199]" open[164,200|165,169] text[200,205] attr[211,215|217,225|216,217|225,226]" attr[227,234|236,289|235,236|289,290]" open[205,291|206,210] text[291,297] attr[303,306|308,316|307,308|316,317]" attr[318,322|324,340|323,324|340,341]" open[297,342|298,302] text[342,347] attr[353,356|358,374|357,358|374,375]" attr[376,380|382,390|381,382|390,391]" open[347,392|348,352] text[392,397] comment[397,445|401,442|397,401]<!-- text[445,451] attr[457,460|462,472|461,462|472,473]" attr[474,478|480,497|479,480|497,498]" open[451,499|452,456] text[499,504] attr[510,513|515,525|514,515|525,526]" attr[527,531|533,545|532,533|545,546]" open[504,547|505,509] text[547,550] close[550,557|552,556] text[557,561] open[561,567|562,566] text[567,572] comment[572,801|576,798|572,576]<!-- text[801,807] comment[807,857|811,854|807,811]<!-- text[857,862] open[862,865|863,864] text[865,904] close[904,908|906,907] text[908,913] attr[921,924|926,958|925,926|958,959]" open[913,960|914,920] close[960,969|962,968] text[969,974] attr[982,985|987,1030|986,987|1030,1031]" attr[1032,1041|1043,1094|1042,1043|1094,1095]" attr[1096,1107|1109,1118|1108,1109|1118,1119]" open[974,1120|975,981] close[1120,1129|1122,1128] text[1129,1134] open[1134,1142|1135,1141] text[1142,1231] close[1231,1240|1233,1239] text[1240,1245] attr[1253,1256|1258,1271|1257,1258|1271,1272]" open[1245,1273|1246,1252] close[1273,1282|1275,1281] text[1282,1287] attr[1295,1298|1300,1310|1299,1300|1310,1311]" open[1287,1312|1288,1294] close[1312,1321|1314,1320] text[1321,1327] comment[1327,1393|1331,1390|1327,1331]<!-- text[1393,1398] open[1398,1406|1399,1405] text[1406,1561] close[1561,1570|1563,1569] text[1570,1575] attr[1583,1586|1588,1633|1587,1588|1633,1634]" attr[1635,1640|-1,-1] attr[1641,1646|-1,-1] open[1575,1647|1576,1582] close[1647,1656|1649,1655] text[1656,1659] close[1659,1666|1661,1665] text[1666,1668] close[1668,1675|1670,1674] text[1675,1676] end=1676
```

## parses: tree

```
Document[0,1676]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,1676] name="html" name[17,21] content[44,1676] startTag[16,44]
    attributes[0]: Attribute[22,35] name="class" value="no-js" name[22,27] value[29,34]
    attributes[1]: Attribute[36,43] name="lang" name[36,40] value[42,42]
    childNodes[0]: Element[48,550] name="head" name[49,53] content[54,550] startTag[48,54]
      childNodes[0]: Text[54,59] value="\n    "
      childNodes[1]: Element[59,81] name="meta" selfClosing name[60,64] content[81,81] startTag[59,81]
        attributes: Attribute[65,80] name="charset" value="utf-8" name[65,72] value[74,79]
      childNodes[2]: Text[81,86] value="\n    "
      childNodes[3]: Element[86,139] name="meta" selfClosing name[87,91] content[139,139] startTag[86,139]
        attributes[0]: Attribute[92,120] name="http-equiv" value="x-ua-compatible" name[92,102] value[104,119]
        attributes[1]: Attribute[121,138] name="content" value="ie=edge" name[121,128] value[130,137]
      childNodes[4]: Text[139,144] value="\n    "
      childNodes[5]: Element[144,159] name="title" name[145,150] content[151,151] startTag[144,151] endTag[151,159]
      childNodes[6]: Text[159,164] value="\n    "
      childNodes[7]: Element[164,200] name="meta" selfClosing name[165,169] content[200,200] startTag[164,200]
        attributes[0]: Attribute[170,188] name="name" value="description" name[170,174] value[176,187]
        attributes[1]: Attribute[189,199] name="content" name[189,196] value[198,198]
      childNodes[8]: Text[200,205] value="\n    "
      childNodes[9]: Element[205,291] name="meta" selfClosing name[206,210] content[291,291] startTag[205,291]
        attributes[0]: Attribute[211,226] name="name" value="viewport" name[211,215] value[217,225]
        attributes[1]: Attribute[227,290] name="content" value="width=device-width, initial-scale=1, shrink-to-fit=no" name[227,234] value[236,289]
      childNodes[10]: Text[291,297] value="\n\n    "
      childNodes[11]: Element[297,342] name="link" selfClosing name[298,302] content[342,342] startTag[297,342]
        attributes[0]: Attribute[303,317] name="rel" value="manifest" name[303,306] value[308,316]
        attributes[1]: Attribute[318,341] name="href" value="site.webmanifest" name[318,322] value[324,340]
      childNodes[12]: Text[342,347] value="\n    "
      childNodes[13]: Element[347,392] name="link" selfClosing name[348,352] content[392,392] startTag[347,392]
        attributes[0]: Attribute[353,375] name="rel" value="apple-touch-icon" name[353,356] value[358,374]
        attributes[1]: Attribute[376,391] name="href" value="icon.png" name[376,380] value[382,390]
      childNodes[14]: Text[392,397] value="\n    "
      childNodes[15]: Comment[397,445] value=" Place favicon.ico in the root directory "
      childNodes[16]: Text[445,451] value="\n\n    "
      childNodes[17]: Element[451,499] name="link" selfClosing name[452,456] content[499,499] startTag[451,499]
        attributes[0]: Attribute[457,473] name="rel" value="stylesheet" name[457,460] value[462,472]
        attributes[1]: Attribute[474,498] name="href" value="css/normalize.css" name[474,478] value[480,497]
      childNodes[18]: Text[499,504] value="\n    "
      childNodes[19]: Element[504,547] name="link" selfClosing name[505,509] content[547,547] startTag[504,547]
        attributes[0]: Attribute[510,526] name="rel" value="stylesheet" name[510,513] value[515,525]
        attributes[1]: Attribute[527,546] name="href" value="css/main.css" name[527,531] value[533,545]
      childNodes[20]: Text[547,550] value="\n  "
    childNodes[1]: Text[557,561] value="\n\n  "
    childNodes[2]: Element[561,1676] name="body" name[562,566] content[567,1676] startTag[561,567]
      childNodes[0]: Text[567,572] value="\n    "
      childNodes[1]: Comment[572,801] value="[if lte IE 9]>\n    <p class=\"browserupgrade\">You are using an <strong>outdated</strong> browser. Please <a href=\"https://browsehappy.com/\">upgrade your browser</a> to improve your experience and security.</p>\n    <![endif]"
      childNodes[2]: Text[801,807] value="\n\n    "
      childNodes[3]: Comment[807,857] value=" Add your site or application content here "
      childNodes[4]: Text[857,862] value="\n    "
      childNodes[5]: Element[862,908] name="p" name[863,864] content[865,904] startTag[862,865] endTag[904,908]
        childNodes: Text[865,904] value="Hello world! This is HTML5 Boilerplate."
      childNodes[6]: Text[908,913] value="\n    "
      childNodes[7]: Element[913,969] name="script" name[914,920] content[960,960] startTag[913,960] endTag[960,969]
        attributes: Attribute[921,959] name="src" value="js/vendor/modernizr-3.6.0.min.js" name[921,924] value[926,958]
      childNodes[8]: Text[969,974] value="\n    "
      childNodes[9]: Element[974,1129] name="script" name[975,981] content[1120,1120] startTag[974,1120] endTag[1120,1129]
        attributes[0]: Attribute[982,1031] name="src" value="https://code.jquery.com/jquery-3.3.1.min.js" name[982,985] value[987,1030]
        attributes[1]: Attribute[1032,1095] name="integrity" value="sha256-FgpCb/KJQlLNfOu91ta32o/NMZxltwRo8QtmkMRdAu8=" name[1032,1041] value[1043,1094]
        attributes[2]: Attribute[1096,1119] name="crossorigin" value="anonymous" name[1096,1107] value[1109,1118]
      childNodes[10]: Text[1129,1134] value="\n    "
      childNodes[11]: Element[1134,1240] name="script" name[1135,1141] content[1142,1231] startTag[1134,1142] endTag[1231,1240]
        childNodes: Text[1142,1231] value="window.jQuery || document.write('<script src=\"js/vendor/jquery-3.3.1.min.js\"><\\/script>')"
      childNodes[12]: Text[1240,1245] value="\n    "
      childNodes[13]: Element[1245,1282] name="script" name[1246,1252] content[1273,1273] startTag[1245,1273] endTag[1273,1282]
        attributes: Attribute[1253,1272] name="src" value="js/plugins.js" name[1253,1256] value[1258,1271]
      childNodes[14]: Text[1282,1287] value="\n    "
      childNodes[15]: Element[1287,1321] name="script" name[1288,1294] content[1312,1312] startTag[1287,1312] endTag[1312,1321]
        attributes: Attribute[1295,1311] name="src" value="js/main.js" name[1295,1298] value[1300,1310]
      childNodes[16]: Text[1321,1327] value="\n\n    "
      childNodes[17]: Comment[1327,1393] value=" Google Analytics: change UA-XXXXX-Y to be your site's ID. "
      childNodes[18]: Text[1393,1398] value="\n    "
      childNodes[19]: Element[1398,1570] name="script" name[1399,1405] content[1406,1561] startTag[1398,1406] endTag[1561,1570]
        childNodes: Text[1406,1561] value="\n      window.ga = function () { ga.q.push(arguments) }; ga.q = []; ga.l = +new Date;\n      ga('create', 'UA-XXXXX-Y', 'auto'); ga('send', 'pageview')\n    "
      childNodes[20]: Text[1570,1575] value="\n    "
      childNodes[21]: Element[1575,1656] name="script" name[1576,1582] content[1647,1647] startTag[1575,1647] endTag[1647,1656]
        attributes[0]: Attribute[1583,1634] name="src" value="https://www.google-analytics.com/analytics.js" name[1583,1586] value[1588,1633]
        attributes[1]: Attribute[1635,1640] name="async" name[1635,1640]
        attributes[2]: Attribute[1641,1646] name="defer" name[1641,1646]
      childNodes[22]: Text[1656,1676] value="\n  \n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html class="no-js" lang="">

  <head>
    <meta charset="utf-8" />
    <meta http-equiv="x-ua-compatible" content="ie=edge" />
    <title></title>
    <meta name="description" content="" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, shrink-to-fit=no"
    />

    <link rel="manifest" href="site.webmanifest" />
    <link rel="apple-touch-icon" href="icon.png" />
    <!-- Place favicon.ico in the root directory -->

    <link rel="stylesheet" href="css/normalize.css" />
    <link rel="stylesheet" href="css/main.css" />
  </head>

  <body>
    <!--[if lte IE 9]>
    <p class="browserupgrade"
  >You are using an <strong>outdated</strong> browser. Please <a
    href="https://browsehappy.com/"
    >upgrade your browser</a
  > to improve your experience and security.</p
>
    <![endif]-->

    <!-- Add your site or application content here -->
    <p>Hello world! This is HTML5 Boilerplate.</p>
    <script src="js/vendor/modernizr-3.6.0.min.js"></script>
    <script
      src="https://code.jquery.com/jquery-3.3.1.min.js"
      integrity="sha256-FgpCb/KJQlLNfOu91ta32o/NMZxltwRo8QtmkMRdAu8="
      crossorigin="anonymous"
    ></script>
    <script
      >window.jQuery || document.write('<script src="js/vendor/jquery-3.3.1.min.js"><\/script>')</script
    >
    <script src="js/plugins.js"></script>
    <script src="js/main.js"></script>

    <!-- Google Analytics: change UA-XXXXX-Y to be your site's ID. -->
    <script>
      window.ga = function () { ga.q.push(arguments) }; ga.q = []; ga.l = +new Date;
      ga('create', 'UA-XXXXX-Y', 'auto'); ga('send', 'pageview')
    </script>
    <script
      src="https://www.google-analytics.com/analytics.js"
      async
      defer
    ></script>
  </body>

</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html class=no-js lang><head><meta charset=utf-8><meta http-equiv=x-ua-compatible content="ie=edge"><title></title><meta name=description content><meta name=viewport content="width=device-width,initial-scale=1,shrink-to-fit=no"><link rel=manifest href=site.webmanifest><link rel=apple-touch-icon href=icon.png><link rel=stylesheet href=css/normalize.css><link rel=stylesheet href=css/main.css></head><body>
    <!--[if lte IE 9]>
    <p class="browserupgrade">You are using an <strong>outdated</strong> browser. Please <a href="https://browsehappy.com/">upgrade your browser</a> to improve your experience and security.</p>
    <![endif]-->

    
    <p>Hello world! This is HTML5 Boilerplate.</p>
    <script src=js/vendor/modernizr-3.6.0.min.js></script>
    <script src=https://code.jquery.com/jquery-3.3.1.min.js integrity="sha256-FgpCb/KJQlLNfOu91ta32o/NMZxltwRo8QtmkMRdAu8=" crossorigin=anonymous></script>
    <script>window.jQuery || document.write('<script src="js/vendor/jquery-3.3.1.min.js"><\/script>')</script>
    <script src=js/plugins.js></script>
    <script src=js/main.js></script>

    
    <script>
      window.ga = function () { ga.q.push(arguments) }; ga.q = []; ga.l = +new Date;
      ga('create', 'UA-XXXXX-Y', 'auto'); ga('send', 'pageview')
    </script>
    <script src=https://www.google-analytics.com/analytics.js async defer></script>
  


</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html class="no-js" lang="">

  <head>
    <meta charset="utf-8">
    <meta http-equiv="x-ua-compatible" content="ie=edge">
    <title></title>
    <meta name="description" content="">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">

    <link rel="manifest" href="site.webmanifest">
    <link rel="apple-touch-icon" href="icon.png">
    <!-- Place favicon.ico in the root directory -->

    <link rel="stylesheet" href="css/normalize.css">
    <link rel="stylesheet" href="css/main.css">
  </head>

  <body>
    <!--[if lte IE 9]>
    <p class="browserupgrade">You are using an <strong>outdated</strong> browser. Please <a href="https://browsehappy.com/">upgrade your browser</a> to improve your experience and security.</p>
    <![endif]-->

    <!-- Add your site or application content here -->
    <p>Hello world! This is HTML5 Boilerplate.</p>
    <script src="js/vendor/modernizr-3.6.0.min.js"></script>
    <script src="https://code.jquery.com/jquery-3.3.1.min.js" integrity="sha256-FgpCb/KJQlLNfOu91ta32o/NMZxltwRo8QtmkMRdAu8=" crossorigin="anonymous"></script>
    <script>window.jQuery || document.write('<script src="js/vendor/jquery-3.3.1.min.js"><\/script>')</script>
    <script src="js/plugins.js"></script>
    <script src="js/main.js"></script>

    <!-- Google Analytics: change UA-XXXXX-Y to be your site's ID. -->
    <script>
      window.ga = function () { ga.q.push(arguments) }; ga.q = []; ga.l = +new Date;
      ga('create', 'UA-XXXXX-Y', 'auto'); ga('send', 'pageview')
    </script>
    <script src="https://www.google-analytics.com/analytics.js" async defer></script>
  </body>

</html>

```
