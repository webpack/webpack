## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] open[31,36|32,35] attr[44,51|53,58|52,53|58,59]" attr[60,63|65,69|64,65|69,70]" open[36,71|37,43] close[71,80|73,79] text[80,81] open[81,84|82,83] attr[92,99|101,106|100,101|106,107]" attr[108,111|113,117|112,113|117,118]" attr[119,124|-1,-1] open[84,125|85,91] close[125,134|127,133] close[134,138|136,137] attr[146,149|151,155|150,151|155,156]" attr[157,164|165,169] open[138,170|139,145] close[170,179|172,178] close[179,185|181,184] attr[193,200|202,207|201,202|207,208]" attr[209,212|214,218|213,214|218,219]" open[185,220|186,192] close[220,229|222,228] comment[229,1336|233,1333|229,233]<!-- attr[1342,1349|1351,1356|1350,1351|1356,1357]" open[1336,1358|1337,1341] text[1358,1359] end=1359
```

## parses: tree

```
Document[0,1359]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[31,185] name="pre" name[32,35] content[36,179] startTag[31,36] endTag[179,185]
        childNodes[0]: Element[36,80] name="script" name[37,43] content[71,71] startTag[36,71] endTag[71,80]
          attributes[0]: Attribute[44,59] name="charset" value="utf-8" name[44,51] value[53,58]
          attributes[1]: Attribute[60,70] name="src" value="a.js" name[60,63] value[65,69]
        childNodes[1]: Text[80,81] value="a"
        childNodes[2]: Element[81,138] name="b" name[82,83] content[84,134] startTag[81,84] endTag[134,138]
          childNodes: Element[84,134] name="script" name[85,91] content[125,125] startTag[84,125] endTag[125,134]
            attributes[0]: Attribute[92,107] name="charset" value="UTF-8" name[92,99] value[101,106]
            attributes[1]: Attribute[108,118] name="src" value="b.js" name[108,111] value[113,117]
            attributes[2]: Attribute[119,124] name="async" name[119,124]
        childNodes[3]: Element[138,179] name="script" name[139,145] content[170,170] startTag[138,170] endTag[170,179]
          attributes[0]: Attribute[146,156] name="src" value="c.js" name[146,149] value[151,155]
          attributes[1]: Attribute[157,169] name="charset" value="utf8" name[157,164] value[165,169]
      childNodes[1]: Element[185,229] name="script" name[186,192] content[220,220] startTag[185,220] endTag[220,229]
        attributes[0]: Attribute[193,208] name="charset" value="utf-8" name[193,200] value[202,207]
        attributes[1]: Attribute[209,219] name="src" value="d.js" name[209,212] value[214,218]
      childNodes[2]: Comment[229,1336] value="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      childNodes[3]: Element[1336,1358] name="meta" selfClosing name[1337,1341] content[1358,1358] startTag[1336,1358]
        attributes: Attribute[1342,1357] name="charset" value="utf-8" name[1342,1349] value[1351,1356]
      childNodes[4]: Text[1358,1359] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title
  >t</title
><pre
  ><script charset="utf-8" src="a.js"></script>a<b><script charset="UTF-8" src="b.js" async></script></b><script src="c.js" charset=utf8></script></pre><script
  charset="utf-8"
  src="d.js"
></script><!--xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--><meta
  charset="utf-8"
/>

```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><pre><script charset=utf-8 src=a.js></script>a<b><script charset=UTF-8 src=b.js async></script></b><script src=c.js charset=utf8></script></pre><script charset=utf-8 src=d.js></script><meta charset=utf-8>

```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><title>t</title><pre><script src=a.js></script>a<b><script src=b.js async></script></b><script src=c.js></script></pre><script src=d.js></script><meta charset=utf-8>

```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><pre><script charset="utf-8" src="a.js"></script>a<b><script charset="UTF-8" src="b.js" async></script></b><script src="c.js" charset=utf8></script></pre><script charset="utf-8" src="d.js"></script><!--xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--><meta charset="utf-8">

```
