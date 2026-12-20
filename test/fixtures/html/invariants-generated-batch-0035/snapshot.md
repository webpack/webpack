## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] open[22,28|23,27] attr[34,41|43,48|42,43|48,49]" open[28,50|29,33] open[50,57|51,56] text[57,60] close[60,68|62,67] close[68,75|70,74] open[75,81|76,80] attr[87,89|91,94|90,91|94,95]" open[81,96|82,86] attr[99,105|107,109|106,107|109,110]" open[96,111|97,98] text[111,120] close[120,124|122,123] open[124,128|125,127] open[128,132|129,131] text[132,134] close[134,139|136,138] open[139,143|140,142] text[143,145] close[145,150|147,149] close[150,155|152,154] close[155,162|157,161] close[162,169|164,168] close[169,176|171,175] text[176,177] end=177
```

## parses: tree

```
Document[0,177]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,177] name="html" name[17,21] content[22,177] startTag[16,22]
    childNodes[0]: Element[22,68] name="head" name[23,27] content[28,68] startTag[22,28]
      childNodes[0]: Element[28,50] name="meta" selfClosing name[29,33] content[50,50] startTag[28,50]
        attributes: Attribute[34,49] name="charset" value="utf-8" name[34,41] value[43,48]
      childNodes[1]: Element[50,68] name="title" name[51,56] content[57,60] startTag[50,57] endTag[60,68]
        childNodes: Text[57,60] value="g35"
    childNodes[1]: Element[75,177] name="body" name[76,80] content[81,177] startTag[75,81]
      childNodes[0]: Element[81,162] name="main" name[82,86] content[96,155] startTag[81,96] endTag[155,162]
        attributes: Attribute[87,95] name="id" value="m35" name[87,89] value[91,94]
        childNodes[0]: Element[96,124] name="p" name[97,98] content[111,120] startTag[96,111] endTag[120,124]
          attributes: Attribute[99,110] name="data-i" value="35" name[99,105] value[107,109]
          childNodes: Text[111,120] value="A&B 1"
        childNodes[1]: Element[124,155] name="ul" name[125,127] content[128,150] startTag[124,128] endTag[150,155]
          childNodes[0]: Element[128,139] name="li" name[129,131] content[132,134] startTag[128,132] endTag[134,139]
            childNodes: Text[132,134] value="16"
          childNodes[1]: Element[139,150] name="li" name[140,142] content[143,145] startTag[139,143] endTag[145,150]
            childNodes: Text[143,145] value="12"
      childNodes[1]: Text[176,177] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html
  ><head><meta charset="utf-8" /><title>g35</title></head
  ><body
    ><main id="m35"
      ><p data-i="35">A&amp;B 1</p
      ><ul><li>16</li><li>12</li></ul></main
    ></body
  ></html
>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>g35</title></head><body><main id=m35><p data-i=35>A&B 1<ul><li>16<li>12</ul></main>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html><head><meta charset="utf-8"><title>g35</title></head><body><main id="m35"><p data-i="35">A&amp;B 1</p><ul><li>16</li><li>12</li></ul></main></body></html>

```
