## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,7|5,6] text[7,8] open[8,11|9,10] text[11,12] close[12,16|14,15] text[16,17] close[17,21|19,20] text[21,22] end=22
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes[0]: Text[3,4] value="a"
        childNodes[1]: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes[0]: Text[7,8] value="b"
          childNodes[1]: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
            childNodes: Text[11,12] value="c"
      childNodes[1]: Element[0,0] name="b"
        childNodes[0]: Element[0,21] name="i"
          childNodes: Text[16,17] value="d"
        childNodes[1]: Text[21,22] value="e"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[12,16]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p>a<b>b<i>c</i></b></p><b><i>d</i>e</b>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes[0]: Text[3,4] value="a"
        childNodes[1]: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes[0]: Text[7,8] value="b"
          childNodes[1]: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
            childNodes: Text[11,12] value="c"
      childNodes[1]: Element[0,0] name="b"
        childNodes[0]: Element[0,21] name="i"
          childNodes: Text[16,17] value="d"
        childNodes[1]: Text[21,22] value="e"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[12,16]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,16] range=[0,16] startOf:content=3 endOf:name=2 endOf:content=12 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[4,12] range=[4,12] startOf:content=7 endOf:name=6 endOf:content=12 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
          Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
            Text[11,12] range=[11,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[0,21] range=[0,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Text[16,17] range=[16,17] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[21,22] range=[21,22] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
      childNodes[1]: Element[0,0] name="b"
        childNodes: Element[0,21] name="i"
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[12,16]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,16] range=[0,16] startOf:content=3 endOf:name=2 endOf:content=12 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Element[4,12] range=[4,12] startOf:content=7 endOf:name=6 endOf:content=12 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
          Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
      Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[0,21] range=[0,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes[0]: Text[3,4] value="a"
        childNodes[1]: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes[0]: Text[7,8] value="b"
          childNodes[1]: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
            childNodes: Text[11,12] value="c"
      childNodes[1]: Element[0,0] name="b"
        childNodes[0]: Element[0,21] name="i"
          childNodes: Text[16,17] value="d"
        childNodes[1]: Text[21,22] value="e"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[12,16]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,16] range=[0,16] startOf:content=3 endOf:name=2 endOf:content=12 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[4,12] range=[4,12] startOf:content=7 endOf:name=6 endOf:content=12 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
          Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
            Text[11,12] range=[11,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[0,21] range=[0,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Text[16,17] range=[16,17] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[21,22] range=[21,22] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes[0]: Text[3,4] value="a"
        childNodes[1]: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes[0]: Text[7,8] value="b"
          childNodes[1]: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
            childNodes: Text[11,12] value="c"
      childNodes[1]: Element[0,0] name="b"
        childNodes[0]: Element[0,21] name="i"
          childNodes: Text[16,17] value="d"
        childNodes[1]: Text[21,22] value="e"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[12,16]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,16] range=[0,16] startOf:content=3 endOf:name=2 endOf:content=12 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[4,12] range=[4,12] startOf:content=7 endOf:name=6 endOf:content=12 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
          Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
            Text[11,12] range=[11,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[0,21] range=[0,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Text[16,17] range=[16,17] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[21,22] range=[21,22] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
      childNodes[1]: Element[0,0] name="b"
        childNodes: Element[0,21] name="i"
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[12,16]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,16] range=[0,16] startOf:content=3 endOf:name=2 endOf:content=12 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Element[4,12] range=[4,12] startOf:content=7 endOf:name=6 endOf:content=12 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
          Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
      Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[0,21] range=[0,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
      childNodes[1]: Element[0,0] name="b"
        childNodes: Element[0,21] name="i"
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[12,16]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,16] range=[0,16] startOf:content=3 endOf:name=2 endOf:content=12 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Element[4,12] range=[4,12] startOf:content=7 endOf:name=6 endOf:content=12 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
          Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
      Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[0,21] range=[0,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes[0]: Text[3,4] value="a"
        childNodes[1]: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes[0]: Text[7,8] value="b"
          childNodes[1]: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
            childNodes: Text[11,12] value="c"
      childNodes[1]: Element[0,0] name="b"
        childNodes[0]: Element[0,21] name="i"
          childNodes: Text[16,17] value="d"
        childNodes[1]: Text[21,22] value="e"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[12,16]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,16] range=[0,16] startOf:content=3 endOf:name=2 endOf:content=12 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[4,12] range=[4,12] startOf:content=7 endOf:name=6 endOf:content=12 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
          Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
            Text[11,12] range=[11,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[0,21] range=[0,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Text[16,17] range=[16,17] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[21,22] range=[21,22] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
      childNodes[1]: Element[0,0] name="b"
        childNodes: Element[0,21] name="i"
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[12,16]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,16] range=[0,16] startOf:content=3 endOf:name=2 endOf:content=12 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Element[4,12] range=[4,12] startOf:content=7 endOf:name=6 endOf:content=12 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
          Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
      Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[0,21] range=[0,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```
