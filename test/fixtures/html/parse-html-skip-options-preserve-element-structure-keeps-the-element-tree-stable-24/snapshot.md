## tokenizes: tokens

```
text[0,1] open[1,8|2,7] text[8,12] open[12,16|13,15] open[16,20|17,19] warning[21,22]:unexpected-null-character text[20,23] close[23,28|25,27] close[28,33|30,32] close[33,41|35,40] text[41,42] end=42
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes[0]: Text[8,12] value="\n  "
        childNodes[1]: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
              childNodes: Text[20,23] value="bc"
      childNodes[2]: Text[41,42] value="d"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[21,22]:unexpected-null-character warning[21,22]:invalid-codepoint
```

## prints {"mode":"minify"}: code

```
a<table>
  <tr><td>bc</table>d
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes[0]: Text[8,12] value="\n  "
        childNodes[1]: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
              childNodes: Text[20,23] value="bc"
      childNodes[2]: Text[41,42] value="d"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[21,22]:unexpected-null-character warning[21,22]:invalid-codepoint
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[0,1] range=[0,1] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[1,41] range=[1,41] startOf:content=8 endOf:name=7 endOf:content=33 flag:selfClosing=false rangeOf:name=[2,7] rangeOf:value=null
        Text[8,12] range=[8,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[12,33] range=[12,33] startOf:content=16 endOf:name=15 endOf:content=33 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
          Element[12,28] range=[12,28] startOf:content=16 endOf:name=15 endOf:content=28 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
            Element[16,28] range=[16,28] startOf:content=20 endOf:name=19 endOf:content=23 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
              Text[20,23] range=[20,23] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[41,42] range=[41,42] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[21,22]:unexpected-null-character warning[21,22]:invalid-codepoint
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[1,41] range=[1,41] startOf:content=8 endOf:name=7 endOf:content=33 flag:selfClosing=false rangeOf:name=[2,7] rangeOf:value=null
        Element[12,33] range=[12,33] startOf:content=16 endOf:name=15 endOf:content=33 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
          Element[12,28] range=[12,28] startOf:content=16 endOf:name=15 endOf:content=28 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
            Element[16,28] range=[16,28] startOf:content=20 endOf:name=19 endOf:content=23 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes[0]: Text[8,12] value="\n  "
        childNodes[1]: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
              childNodes: Text[20,23] value="bc"
      childNodes[2]: Text[41,42] value="d"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[21,22]:unexpected-null-character warning[21,22]:invalid-codepoint
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[0,1] range=[0,1] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[1,41] range=[1,41] startOf:content=8 endOf:name=7 endOf:content=33 flag:selfClosing=false rangeOf:name=[2,7] rangeOf:value=null
        Text[8,12] range=[8,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[12,33] range=[12,33] startOf:content=16 endOf:name=15 endOf:content=33 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
          Element[12,28] range=[12,28] startOf:content=16 endOf:name=15 endOf:content=28 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
            Element[16,28] range=[16,28] startOf:content=20 endOf:name=19 endOf:content=23 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
              Text[20,23] range=[20,23] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[41,42] range=[41,42] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes[0]: Text[8,12] value="\n  "
        childNodes[1]: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
              childNodes: Text[20,23] value="bc"
      childNodes[2]: Text[41,42] value="d"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[21,22]:unexpected-null-character warning[21,22]:invalid-codepoint
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[0,1] range=[0,1] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[1,41] range=[1,41] startOf:content=8 endOf:name=7 endOf:content=33 flag:selfClosing=false rangeOf:name=[2,7] rangeOf:value=null
        Text[8,12] range=[8,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[12,33] range=[12,33] startOf:content=16 endOf:name=15 endOf:content=33 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
          Element[12,28] range=[12,28] startOf:content=16 endOf:name=15 endOf:content=28 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
            Element[16,28] range=[16,28] startOf:content=20 endOf:name=19 endOf:content=23 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
              Text[20,23] range=[20,23] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[41,42] range=[41,42] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[21,22]:unexpected-null-character warning[21,22]:invalid-codepoint
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[1,41] range=[1,41] startOf:content=8 endOf:name=7 endOf:content=33 flag:selfClosing=false rangeOf:name=[2,7] rangeOf:value=null
        Element[12,33] range=[12,33] startOf:content=16 endOf:name=15 endOf:content=33 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
          Element[12,28] range=[12,28] startOf:content=16 endOf:name=15 endOf:content=28 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
            Element[16,28] range=[16,28] startOf:content=20 endOf:name=19 endOf:content=23 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[21,22]:unexpected-null-character warning[21,22]:invalid-codepoint
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[1,41] range=[1,41] startOf:content=8 endOf:name=7 endOf:content=33 flag:selfClosing=false rangeOf:name=[2,7] rangeOf:value=null
        Element[12,33] range=[12,33] startOf:content=16 endOf:name=15 endOf:content=33 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
          Element[12,28] range=[12,28] startOf:content=16 endOf:name=15 endOf:content=28 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
            Element[16,28] range=[16,28] startOf:content=20 endOf:name=19 endOf:content=23 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes[0]: Text[8,12] value="\n  "
        childNodes[1]: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
              childNodes: Text[20,23] value="bc"
      childNodes[2]: Text[41,42] value="d"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[21,22]:unexpected-null-character warning[21,22]:invalid-codepoint
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[0,1] range=[0,1] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[1,41] range=[1,41] startOf:content=8 endOf:name=7 endOf:content=33 flag:selfClosing=false rangeOf:name=[2,7] rangeOf:value=null
        Text[8,12] range=[8,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[12,33] range=[12,33] startOf:content=16 endOf:name=15 endOf:content=33 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
          Element[12,28] range=[12,28] startOf:content=16 endOf:name=15 endOf:content=28 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
            Element[16,28] range=[16,28] startOf:content=20 endOf:name=19 endOf:content=23 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
              Text[20,23] range=[20,23] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[41,42] range=[41,42] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[21,22]:unexpected-null-character warning[21,22]:invalid-codepoint
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[1,41] range=[1,41] startOf:content=8 endOf:name=7 endOf:content=33 flag:selfClosing=false rangeOf:name=[2,7] rangeOf:value=null
        Element[12,33] range=[12,33] startOf:content=16 endOf:name=15 endOf:content=33 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
          Element[12,28] range=[12,28] startOf:content=16 endOf:name=15 endOf:content=28 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
            Element[16,28] range=[16,28] startOf:content=20 endOf:name=19 endOf:content=23 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
```
