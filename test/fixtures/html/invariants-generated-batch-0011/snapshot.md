## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] open[22,28|23,27] attr[34,41|43,48|42,43|48,49]" open[28,50|29,33] open[50,57|51,56] text[57,60] close[60,68|62,67] close[68,75|70,74] open[75,81|76,80] attr[87,89|91,94|90,91|94,95]" open[81,96|82,86] attr[99,105|107,109|106,107|109,110]" open[96,111|97,98] text[111,121] close[121,125|123,124] open[125,129|126,128] open[129,133|130,132] text[133,135] close[135,140|137,139] open[140,144|141,143] text[144,146] close[146,151|148,150] close[151,156|153,155] close[156,163|158,162] close[163,170|165,169] close[170,177|172,176] text[177,178] end=178
```

## parses: tree

```
Document[0,178]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,178] name="html" name[17,21] content[22,178] startTag[16,22]
    childNodes[0]: Element[22,68] name="head" name[23,27] content[28,68] startTag[22,28]
      childNodes[0]: Element[28,50] name="meta" selfClosing name[29,33] content[50,50] startTag[28,50]
        attributes: Attribute[34,49] name="charset" value="utf-8" name[34,41] value[43,48]
      childNodes[1]: Element[50,68] name="title" name[51,56] content[57,60] startTag[50,57] endTag[60,68]
        childNodes: Text[57,60] value="g11"
    childNodes[1]: Element[75,178] name="body" name[76,80] content[81,178] startTag[75,81]
      childNodes[0]: Element[81,163] name="main" name[82,86] content[96,156] startTag[81,96] endTag[156,163]
        attributes: Attribute[87,95] name="id" value="m11" name[87,89] value[91,94]
        childNodes[0]: Element[96,125] name="p" name[97,98] content[111,121] startTag[96,111] endTag[121,125]
          attributes: Attribute[99,110] name="data-i" value="11" name[99,105] value[107,109]
          childNodes: Text[111,121] value="A&B 11"
        childNodes[1]: Element[125,156] name="ul" name[126,128] content[129,151] startTag[125,129] endTag[151,156]
          childNodes[0]: Element[129,140] name="li" name[130,132] content[133,135] startTag[129,133] endTag[135,140]
            childNodes: Text[133,135] value="11"
          childNodes[1]: Element[140,151] name="li" name[141,143] content[144,146] startTag[140,144] endTag[146,151]
            childNodes: Text[144,146] value="11"
      childNodes[1]: Text[177,178] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html
  ><head><meta charset="utf-8" /><title>g11</title></head
  ><body
    ><main id="m11"
      ><p data-i="11">A&amp;B 11</p
      ><ul><li>11</li><li>11</li></ul></main
    ></body
  ></html
>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>g11</title></head><body><main id=m11><p data-i=11>A&B 11<ul><li>11<li>11</ul></main>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html><head><meta charset="utf-8"><title>g11</title></head><body><main id="m11"><p data-i="11">A&amp;B 11</p><ul><li>11</li><li>11</li></ul></main></body></html>

```
