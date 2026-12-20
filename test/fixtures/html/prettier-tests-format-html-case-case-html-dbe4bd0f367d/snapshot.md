## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,27|29,43|28,29|43,44]" open[16,45|17,21] text[45,48] open[48,54|49,53] text[54,59] attr[65,72|74,79|73,74|79,80]" open[59,81|60,64] text[81,86] open[86,93|87,92] text[93,101] close[101,109|103,108] text[109,114] attr[120,124|126,137|125,126|137,138]" attr[139,146|148,158|147,148|158,159]" open[114,160|115,119] text[160,163] close[163,170|165,169] text[170,173] open[173,179|174,178] text[179,184] open[184,187|185,186] text[187,199] open[199,203|200,202] text[203,230] close[230,234|232,233] text[234,239] open[239,247|240,246] text[247,402] close[402,411|404,410] text[411,416] attr[424,427|429,474|428,429|474,475]" attr[476,481|-1,-1] attr[482,487|-1,-1] open[416,488|417,423] close[488,497|490,496] text[497,500] close[500,507|502,506] text[507,508] close[508,515|510,514] text[515,516] end=516
```

## parses: tree

```
Document[0,516]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,516] name="html" name[17,21] content[45,516] startTag[16,45]
    attributes: Attribute[22,44] name="class" value="no-js mY-ClAsS" name[22,27] value[29,43]
    childNodes[0]: Element[48,163] name="head" name[49,53] content[54,163] startTag[48,54]
      childNodes[0]: Text[54,59] value="\n    "
      childNodes[1]: Element[59,81] name="meta" selfClosing name[60,64] content[81,81] startTag[59,81]
        attributes: Attribute[65,80] name="charset" value="utf-8" name[65,72] value[74,79]
      childNodes[2]: Text[81,86] value="\n    "
      childNodes[3]: Element[86,109] name="title" name[87,92] content[93,101] startTag[86,93] endTag[101,109]
        childNodes: Text[93,101] value="My tITlE"
      childNodes[4]: Text[109,114] value="\n    "
      childNodes[5]: Element[114,160] name="meta" selfClosing name[115,119] content[160,160] startTag[114,160]
        attributes[0]: Attribute[120,138] name="name" value="description" name[120,124] value[126,137]
        attributes[1]: Attribute[139,159] name="content" value="My CoNtEnT" name[139,146] value[148,158]
      childNodes[6]: Text[160,163] value="\n  "
    childNodes[1]: Text[170,173] value="\n  "
    childNodes[2]: Element[173,516] name="body" name[174,178] content[179,516] startTag[173,179]
      childNodes[0]: Text[179,184] value="\n    "
      childNodes[1]: Element[184,234] name="p" name[185,186] content[187,230] startTag[184,187] endTag[230,234]
        childNodes[0]: Text[187,199] value="Hello world!"
        childNodes[1]: Element[199,203] name="br" selfClosing name[200,202] content[203,203] startTag[199,203]
        childNodes[2]: Text[203,230] value=" This is HTML5 Boilerplate."
      childNodes[2]: Text[234,239] value="\n    "
      childNodes[3]: Element[239,411] name="script" name[240,246] content[247,402] startTag[239,247] endTag[402,411]
        childNodes: Text[247,402] value="\n      window.ga = function () { ga.q.push(arguments) }; ga.q = []; ga.l = +new Date;\n      ga('create', 'UA-XXXXX-Y', 'auto'); ga('send', 'pageview')\n    "
      childNodes[4]: Text[411,416] value="\n    "
      childNodes[5]: Element[416,497] name="script" name[417,423] content[488,488] startTag[416,488] endTag[488,497]
        attributes[0]: Attribute[424,475] name="src" value="https://www.google-analytics.com/analytics.js" name[424,427] value[429,474]
        attributes[1]: Attribute[476,481] name="async" name[476,481]
        attributes[2]: Attribute[482,487] name="defer" name[482,487]
      childNodes[6]: Text[497,516] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html class="no-js mY-ClAsS">
  <head>
    <meta charset="utf-8" />
    <title>My tITlE</title>
    <meta name="description" content="My CoNtEnT" />
  </head>
  <body>
    <p>Hello world!<br /> This is HTML5 Boilerplate.</p>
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
<!doctype html><html class="no-js mY-ClAsS"><head><meta charset=utf-8><title>My tITlE</title><meta name=description content="My CoNtEnT"></head><body>
    <p>Hello world!<br> This is HTML5 Boilerplate.</p>
    <script>
      window.ga = function () { ga.q.push(arguments) }; ga.q = []; ga.l = +new Date;
      ga('create', 'UA-XXXXX-Y', 'auto'); ga('send', 'pageview')
    </script>
    <script src=https://www.google-analytics.com/analytics.js async defer></script>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<HTML CLASS="no-js mY-ClAsS">
  <HEAD>
    <META CHARSET="utf-8">
    <TITLE>My tITlE</TITLE>
    <META NAME="description" content="My CoNtEnT">
  </HEAD>
  <body>
    <P>Hello world!<BR> This is HTML5 Boilerplate.</P>
    <SCRIPT>
      window.ga = function () { ga.q.push(arguments) }; ga.q = []; ga.l = +new Date;
      ga('create', 'UA-XXXXX-Y', 'auto'); ga('send', 'pageview')
    </SCRIPT>
    <SCRIPT src="https://www.google-analytics.com/analytics.js" ASYNC DEFER></SCRIPT>
  </body>
</HTML>

```
