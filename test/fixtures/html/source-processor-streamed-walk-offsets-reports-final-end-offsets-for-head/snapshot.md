## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,34|28,33] text[34,35] close[35,43|37,42] attr[51,54|56,60|55,56|60,61]" open[43,62|44,50] close[62,71|64,70] open[71,78|72,77] text[78,91] close[91,99|93,98] attr[105,108|110,120|109,110|120,121]" attr[122,126|128,133|127,128|133,134]" open[99,135|100,104] close[135,142|137,141] open[142,148|143,147] open[148,151|149,150] text[151,152] close[152,156|154,155] close[156,163|158,162] close[163,170|165,169] end=170
```

## parses: tree

```
Document[0,170]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,170] name="html" name[16,20] content[21,163] startTag[15,21] endTag[163,170]
    childNodes[0]: Element[21,135] name="head" name[22,26] content[27,135] startTag[21,27]
      childNodes[0]: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
        childNodes: Text[34,35] value="t"
      childNodes[1]: Element[43,71] name="script" name[44,50] content[62,62] startTag[43,62] endTag[62,71]
        attributes: Attribute[51,61] name="src" value="a.js" name[51,54] value[56,60]
      childNodes[2]: Element[71,99] name="style" name[72,77] content[78,91] startTag[71,78] endTag[91,99]
        childNodes: Text[78,91] value=".a{color:red}"
      childNodes[3]: Element[99,135] name="link" selfClosing name[100,104] content[135,135] startTag[99,135]
        attributes[0]: Attribute[105,121] name="rel" value="stylesheet" name[105,108] value[110,120]
        attributes[1]: Attribute[122,134] name="href" value="a.css" name[122,126] value[128,133]
    childNodes[1]: Element[142,170] name="body" name[143,147] content[148,170] startTag[142,148]
      childNodes: Element[148,156] name="p" name[149,150] content[151,152] startTag[148,151] endTag[152,156]
        childNodes: Text[151,152] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><head
    ><title>t</title
    ><script src="a.js"></script
    ><style>.a{color:red}</style
    ><link rel="stylesheet" href="a.css" /></head
  ><body><p>x</p></body></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>t</title><script src=a.js></script><style>.a{color:red}</style><link rel=stylesheet href=a.css></head><body><p>x</body></html>
```

## prints {"visit":{"types":["Element"],"fields":["name","range"],"exit":false}}: visits

```
Element[15,170] name="html" range=[15,170]
Element[21,135] name="head" range=[21,135]
Element[27,43] name="title" range=[27,43]
Element[43,71] name="script" range=[43,71]
Element[71,99] name="style" range=[71,99]
Element[99,135] name="link" range=[99,135]
Element[142,170] name="body" range=[142,170]
Element[148,156] name="p" range=[148,156]
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><html><head><title>t</title><script src="a.js"></script><style>.a{color:red}</style><link rel="stylesheet" href="a.css"></head><body><p>x</p></body></html>
```
