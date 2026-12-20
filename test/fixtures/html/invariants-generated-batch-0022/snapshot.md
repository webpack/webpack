## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] open[22,28|23,27] attr[34,41|43,48|42,43|48,49]" open[28,50|29,33] open[50,57|51,56] text[57,60] close[60,68|62,67] close[68,75|70,74] open[75,81|76,80] attr[87,89|91,94|90,91|94,95]" open[81,96|82,86] attr[99,105|107,109|106,107|109,110]" open[96,111|97,98] text[111,120] close[120,124|122,123] open[124,128|125,127] open[128,132|129,131] text[132,133] close[133,138|135,137] open[138,142|139,141] text[142,144] close[144,149|146,148] close[149,154|151,153] close[154,161|156,160] close[161,168|163,167] close[168,175|170,174] text[175,176] end=176
```

## parses: tree

```
Document[0,176]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,176] name="html" name[17,21] content[22,176] startTag[16,22]
    childNodes[0]: Element[22,68] name="head" name[23,27] content[28,68] startTag[22,28]
      childNodes[0]: Element[28,50] name="meta" selfClosing name[29,33] content[50,50] startTag[28,50]
        attributes: Attribute[34,49] name="charset" value="utf-8" name[34,41] value[43,48]
      childNodes[1]: Element[50,68] name="title" name[51,56] content[57,60] startTag[50,57] endTag[60,68]
        childNodes: Text[57,60] value="g22"
    childNodes[1]: Element[75,176] name="body" name[76,80] content[81,176] startTag[75,81]
      childNodes[0]: Element[81,161] name="main" name[82,86] content[96,154] startTag[81,96] endTag[154,161]
        attributes: Attribute[87,95] name="id" value="m22" name[87,89] value[91,94]
        childNodes[0]: Element[96,124] name="p" name[97,98] content[111,120] startTag[96,111] endTag[120,124]
          attributes: Attribute[99,110] name="data-i" value="22" name[99,105] value[107,109]
          childNodes: Text[111,120] value="A&B 5"
        childNodes[1]: Element[124,154] name="ul" name[125,127] content[128,149] startTag[124,128] endTag[149,154]
          childNodes[0]: Element[128,138] name="li" name[129,131] content[132,133] startTag[128,132] endTag[133,138]
            childNodes: Text[132,133] value="3"
          childNodes[1]: Element[138,149] name="li" name[139,141] content[142,144] startTag[138,142] endTag[144,149]
            childNodes: Text[142,144] value="22"
      childNodes[1]: Text[175,176] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html
  ><head><meta charset="utf-8" /><title>g22</title></head
  ><body
    ><main id="m22"
      ><p data-i="22">A&amp;B 5</p
      ><ul><li>3</li><li>22</li></ul></main
    ></body
  ></html
>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>g22</title></head><body><main id=m22><p data-i=22>A&B 5<ul><li>3<li>22</ul></main>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html><head><meta charset="utf-8"><title>g22</title></head><body><main id="m22"><p data-i="22">A&amp;B 5</p><ul><li>3</li><li>22</li></ul></main></body></html>

```
