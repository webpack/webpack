## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] text[15,21] close[21,26|23,25] close[26,31|28,30] close[31,39|33,38] end=39
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
              childNodes: Text[15,21] value="quirks"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<table><tr><td>quirks</table>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
              childNodes: Text[15,21] value="quirks"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,39] range=[0,39] startOf:content=7 endOf:name=6 endOf:content=31 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[7,31] range=[7,31] startOf:content=11 endOf:name=10 endOf:content=31 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
          Element[7,26] range=[7,26] startOf:content=11 endOf:name=10 endOf:content=26 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
            Element[11,26] range=[11,26] startOf:content=15 endOf:name=14 endOf:content=21 flag:selfClosing=false rangeOf:name=[12,14] rangeOf:value=null
              Text[15,21] range=[15,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,39] range=[0,39] startOf:content=7 endOf:name=6 endOf:content=31 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[7,31] range=[7,31] startOf:content=11 endOf:name=10 endOf:content=31 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
          Element[7,26] range=[7,26] startOf:content=11 endOf:name=10 endOf:content=26 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
            Element[11,26] range=[11,26] startOf:content=15 endOf:name=14 endOf:content=21 flag:selfClosing=false rangeOf:name=[12,14] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
              childNodes: Text[15,21] value="quirks"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,39] range=[0,39] startOf:content=7 endOf:name=6 endOf:content=31 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[7,31] range=[7,31] startOf:content=11 endOf:name=10 endOf:content=31 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
          Element[7,26] range=[7,26] startOf:content=11 endOf:name=10 endOf:content=26 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
            Element[11,26] range=[11,26] startOf:content=15 endOf:name=14 endOf:content=21 flag:selfClosing=false rangeOf:name=[12,14] rangeOf:value=null
              Text[15,21] range=[15,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
              childNodes: Text[15,21] value="quirks"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,39] range=[0,39] startOf:content=7 endOf:name=6 endOf:content=31 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[7,31] range=[7,31] startOf:content=11 endOf:name=10 endOf:content=31 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
          Element[7,26] range=[7,26] startOf:content=11 endOf:name=10 endOf:content=26 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
            Element[11,26] range=[11,26] startOf:content=15 endOf:name=14 endOf:content=21 flag:selfClosing=false rangeOf:name=[12,14] rangeOf:value=null
              Text[15,21] range=[15,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,39] range=[0,39] startOf:content=7 endOf:name=6 endOf:content=31 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[7,31] range=[7,31] startOf:content=11 endOf:name=10 endOf:content=31 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
          Element[7,26] range=[7,26] startOf:content=11 endOf:name=10 endOf:content=26 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
            Element[11,26] range=[11,26] startOf:content=15 endOf:name=14 endOf:content=21 flag:selfClosing=false rangeOf:name=[12,14] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,39] range=[0,39] startOf:content=7 endOf:name=6 endOf:content=31 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[7,31] range=[7,31] startOf:content=11 endOf:name=10 endOf:content=31 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
          Element[7,26] range=[7,26] startOf:content=11 endOf:name=10 endOf:content=26 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
            Element[11,26] range=[11,26] startOf:content=15 endOf:name=14 endOf:content=21 flag:selfClosing=false rangeOf:name=[12,14] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
              childNodes: Text[15,21] value="quirks"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,39] range=[0,39] startOf:content=7 endOf:name=6 endOf:content=31 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[7,31] range=[7,31] startOf:content=11 endOf:name=10 endOf:content=31 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
          Element[7,26] range=[7,26] startOf:content=11 endOf:name=10 endOf:content=26 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
            Element[11,26] range=[11,26] startOf:content=15 endOf:name=14 endOf:content=21 flag:selfClosing=false rangeOf:name=[12,14] rangeOf:value=null
              Text[15,21] range=[15,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,39] range=[0,39] startOf:content=7 endOf:name=6 endOf:content=31 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[7,31] range=[7,31] startOf:content=11 endOf:name=10 endOf:content=31 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
          Element[7,26] range=[7,26] startOf:content=11 endOf:name=10 endOf:content=26 flag:selfClosing=false rangeOf:name=[8,10] rangeOf:value=null
            Element[11,26] range=[11,26] startOf:content=15 endOf:name=14 endOf:content=21 flag:selfClosing=false rangeOf:name=[12,14] rangeOf:value=null
```
