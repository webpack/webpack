## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] open[22,28|23,27] attr[34,41|43,48|42,43|48,49]" open[28,50|29,33] open[50,57|51,56] text[57,60] close[60,68|62,67] close[68,75|70,74] open[75,81|76,80] attr[87,89|91,94|90,91|94,95]" open[81,96|82,86] attr[99,105|107,109|106,107|109,110]" open[96,111|97,98] text[111,120] close[120,124|122,123] open[124,128|125,127] open[128,132|129,131] text[132,133] close[133,138|135,137] open[138,142|139,141] text[142,143] close[143,148|145,147] close[148,153|150,152] close[153,160|155,159] close[160,167|162,166] close[167,174|169,173] text[174,175] end=175
```

## parses: tree

```
Document[0,175]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,175] name="html" name[17,21] content[22,175] startTag[16,22]
    childNodes[0]: Element[22,68] name="head" name[23,27] content[28,68] startTag[22,28]
      childNodes[0]: Element[28,50] name="meta" selfClosing name[29,33] content[50,50] startTag[28,50]
        attributes: Attribute[34,49] name="charset" value="utf-8" name[34,41] value[43,48]
      childNodes[1]: Element[50,68] name="title" name[51,56] content[57,60] startTag[50,57] endTag[60,68]
        childNodes: Text[57,60] value="g25"
    childNodes[1]: Element[75,175] name="body" name[76,80] content[81,175] startTag[75,81]
      childNodes[0]: Element[81,160] name="main" name[82,86] content[96,153] startTag[81,96] endTag[153,160]
        attributes: Attribute[87,95] name="id" value="m25" name[87,89] value[91,94]
        childNodes[0]: Element[96,124] name="p" name[97,98] content[111,120] startTag[96,111] endTag[120,124]
          attributes: Attribute[99,110] name="data-i" value="25" name[99,105] value[107,109]
          childNodes: Text[111,120] value="A&B 8"
        childNodes[1]: Element[124,153] name="ul" name[125,127] content[128,148] startTag[124,128] endTag[148,153]
          childNodes[0]: Element[128,138] name="li" name[129,131] content[132,133] startTag[128,132] endTag[133,138]
            childNodes: Text[132,133] value="6"
          childNodes[1]: Element[138,148] name="li" name[139,141] content[142,143] startTag[138,142] endTag[143,148]
            childNodes: Text[142,143] value="2"
      childNodes[1]: Text[174,175] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html
  ><head><meta charset="utf-8" /><title>g25</title></head
  ><body
    ><main id="m25"
      ><p data-i="25">A&amp;B 8</p
      ><ul><li>6</li><li>2</li></ul></main
    ></body
  ></html
>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>g25</title></head><body><main id=m25><p data-i=25>A&B 8<ul><li>6<li>2</ul></main>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html><head><meta charset="utf-8"><title>g25</title></head><body><main id="m25"><p data-i="25">A&amp;B 8</p><ul><li>6</li><li>2</li></ul></main></body></html>

```
