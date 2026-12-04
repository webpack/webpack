## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,34|28,33] text[34,35] close[35,43|37,42] close[43,50|45,49] open[50,56|51,55] text[56,58] close[58,65|60,64] close[65,72|67,71] end=72
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,72] name="html" name[16,20] content[21,65] startTag[15,21] endTag[65,72]
    childNodes[0]: Element[21,43] name="head" name[22,26] content[27,43] startTag[21,27]
      childNodes: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
        childNodes: Text[34,35] value="t"
    childNodes[1]: Element[50,72] name="body" name[51,55] content[56,72] startTag[50,56]
      childNodes: Text[56,58] value="hi"
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>t</title></head><body>hi</body></html>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,72] name="html" name[16,20] content[21,65] startTag[15,21] endTag[65,72]
    childNodes[0]: Element[21,43] name="head" name[22,26] content[27,43] startTag[21,27]
      childNodes: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
        childNodes: Text[34,35] value="t"
    childNodes[1]: Element[50,72] name="body" name[51,55] content[56,72] startTag[50,56]
      childNodes: Text[56,58] value="hi"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Doctype[0,15] range=[0,15] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[15,72] range=[15,72] startOf:content=21 endOf:name=20 endOf:content=65 flag:selfClosing=false rangeOf:name=[16,20] rangeOf:value=null
    Element[21,43] range=[21,43] startOf:content=27 endOf:name=26 endOf:content=43 flag:selfClosing=false rangeOf:name=[22,26] rangeOf:value=null
      Element[27,43] range=[27,43] startOf:content=34 endOf:name=33 endOf:content=35 flag:selfClosing=false rangeOf:name=[28,33] rangeOf:value=null
        Text[34,35] range=[34,35] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[50,72] range=[50,72] startOf:content=56 endOf:name=55 endOf:content=72 flag:selfClosing=false rangeOf:name=[51,55] rangeOf:value=null
      Text[56,58] range=[56,58] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,72] name="html" name[16,20] content[21,65] startTag[15,21] endTag[65,72]
    childNodes[0]: Element[21,43] name="head" name[22,26] content[27,43] startTag[21,27]
      childNodes: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
    childNodes[1]: Element[50,72] name="body" name[51,55] content[56,72] startTag[50,56]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Doctype[0,15] range=[0,15] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[15,72] range=[15,72] startOf:content=21 endOf:name=20 endOf:content=65 flag:selfClosing=false rangeOf:name=[16,20] rangeOf:value=null
    Element[21,43] range=[21,43] startOf:content=27 endOf:name=26 endOf:content=43 flag:selfClosing=false rangeOf:name=[22,26] rangeOf:value=null
      Element[27,43] range=[27,43] startOf:content=34 endOf:name=33 endOf:content=35 flag:selfClosing=false rangeOf:name=[28,33] rangeOf:value=null
    Element[50,72] range=[50,72] startOf:content=56 endOf:name=55 endOf:content=72 flag:selfClosing=false rangeOf:name=[51,55] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,72] name="html" name[16,20] content[21,65] startTag[15,21] endTag[65,72]
    childNodes[0]: Element[21,43] name="head" name[22,26] content[27,43] startTag[21,27]
      childNodes: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
        childNodes: Text[34,35] value="t"
    childNodes[1]: Element[50,72] name="body" name[51,55] content[56,72] startTag[50,56]
      childNodes: Text[56,58] value="hi"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Doctype[0,15] range=[0,15] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[15,72] range=[15,72] startOf:content=21 endOf:name=20 endOf:content=65 flag:selfClosing=false rangeOf:name=[16,20] rangeOf:value=null
    Element[21,43] range=[21,43] startOf:content=27 endOf:name=26 endOf:content=43 flag:selfClosing=false rangeOf:name=[22,26] rangeOf:value=null
      Element[27,43] range=[27,43] startOf:content=34 endOf:name=33 endOf:content=35 flag:selfClosing=false rangeOf:name=[28,33] rangeOf:value=null
        Text[34,35] range=[34,35] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[50,72] range=[50,72] startOf:content=56 endOf:name=55 endOf:content=72 flag:selfClosing=false rangeOf:name=[51,55] rangeOf:value=null
      Text[56,58] range=[56,58] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[15,72] name="html" name[16,20] content[21,65] startTag[15,21] endTag[65,72]
    childNodes[0]: Element[21,43] name="head" name[22,26] content[27,43] startTag[21,27]
      childNodes: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
        childNodes: Text[34,35] value="t"
    childNodes[1]: Element[50,72] name="body" name[51,55] content[56,72] startTag[50,56]
      childNodes: Text[56,58] value="hi"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[15,72] range=[15,72] startOf:content=21 endOf:name=20 endOf:content=65 flag:selfClosing=false rangeOf:name=[16,20] rangeOf:value=null
    Element[21,43] range=[21,43] startOf:content=27 endOf:name=26 endOf:content=43 flag:selfClosing=false rangeOf:name=[22,26] rangeOf:value=null
      Element[27,43] range=[27,43] startOf:content=34 endOf:name=33 endOf:content=35 flag:selfClosing=false rangeOf:name=[28,33] rangeOf:value=null
        Text[34,35] range=[34,35] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[50,72] range=[50,72] startOf:content=56 endOf:name=55 endOf:content=72 flag:selfClosing=false rangeOf:name=[51,55] rangeOf:value=null
      Text[56,58] range=[56,58] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,72] name="html" name[16,20] content[21,65] startTag[15,21] endTag[65,72]
    childNodes[0]: Element[21,43] name="head" name[22,26] content[27,43] startTag[21,27]
      childNodes: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
    childNodes[1]: Element[50,72] name="body" name[51,55] content[56,72] startTag[50,56]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Doctype[0,15] range=[0,15] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[15,72] range=[15,72] startOf:content=21 endOf:name=20 endOf:content=65 flag:selfClosing=false rangeOf:name=[16,20] rangeOf:value=null
    Element[21,43] range=[21,43] startOf:content=27 endOf:name=26 endOf:content=43 flag:selfClosing=false rangeOf:name=[22,26] rangeOf:value=null
      Element[27,43] range=[27,43] startOf:content=34 endOf:name=33 endOf:content=35 flag:selfClosing=false rangeOf:name=[28,33] rangeOf:value=null
    Element[50,72] range=[50,72] startOf:content=56 endOf:name=55 endOf:content=72 flag:selfClosing=false rangeOf:name=[51,55] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[15,72] name="html" name[16,20] content[21,65] startTag[15,21] endTag[65,72]
    childNodes[0]: Element[21,43] name="head" name[22,26] content[27,43] startTag[21,27]
      childNodes: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
    childNodes[1]: Element[50,72] name="body" name[51,55] content[56,72] startTag[50,56]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[15,72] range=[15,72] startOf:content=21 endOf:name=20 endOf:content=65 flag:selfClosing=false rangeOf:name=[16,20] rangeOf:value=null
    Element[21,43] range=[21,43] startOf:content=27 endOf:name=26 endOf:content=43 flag:selfClosing=false rangeOf:name=[22,26] rangeOf:value=null
      Element[27,43] range=[27,43] startOf:content=34 endOf:name=33 endOf:content=35 flag:selfClosing=false rangeOf:name=[28,33] rangeOf:value=null
    Element[50,72] range=[50,72] startOf:content=56 endOf:name=55 endOf:content=72 flag:selfClosing=false rangeOf:name=[51,55] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[15,72] name="html" name[16,20] content[21,65] startTag[15,21] endTag[65,72]
    childNodes[0]: Element[21,43] name="head" name[22,26] content[27,43] startTag[21,27]
      childNodes: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
        childNodes: Text[34,35] value="t"
    childNodes[1]: Element[50,72] name="body" name[51,55] content[56,72] startTag[50,56]
      childNodes: Text[56,58] value="hi"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[15,72] range=[15,72] startOf:content=21 endOf:name=20 endOf:content=65 flag:selfClosing=false rangeOf:name=[16,20] rangeOf:value=null
    Element[21,43] range=[21,43] startOf:content=27 endOf:name=26 endOf:content=43 flag:selfClosing=false rangeOf:name=[22,26] rangeOf:value=null
      Element[27,43] range=[27,43] startOf:content=34 endOf:name=33 endOf:content=35 flag:selfClosing=false rangeOf:name=[28,33] rangeOf:value=null
        Text[34,35] range=[34,35] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[50,72] range=[50,72] startOf:content=56 endOf:name=55 endOf:content=72 flag:selfClosing=false rangeOf:name=[51,55] rangeOf:value=null
      Text[56,58] range=[56,58] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[15,72] name="html" name[16,20] content[21,65] startTag[15,21] endTag[65,72]
    childNodes[0]: Element[21,43] name="head" name[22,26] content[27,43] startTag[21,27]
      childNodes: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
    childNodes[1]: Element[50,72] name="body" name[51,55] content[56,72] startTag[50,56]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[15,72] range=[15,72] startOf:content=21 endOf:name=20 endOf:content=65 flag:selfClosing=false rangeOf:name=[16,20] rangeOf:value=null
    Element[21,43] range=[21,43] startOf:content=27 endOf:name=26 endOf:content=43 flag:selfClosing=false rangeOf:name=[22,26] rangeOf:value=null
      Element[27,43] range=[27,43] startOf:content=34 endOf:name=33 endOf:content=35 flag:selfClosing=false rangeOf:name=[28,33] rangeOf:value=null
    Element[50,72] range=[50,72] startOf:content=56 endOf:name=55 endOf:content=72 flag:selfClosing=false rangeOf:name=[51,55] rangeOf:value=null
```
