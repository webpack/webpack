## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] text[13,14] open[14,22|15,21] text[22,23] close[23,30|25,29] text[30,35] end=35
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes[0]: Text[13,14] value="t"
          childNodes[1]: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
            childNodes: Text[22,23] value="g"
      childNodes[1]: Text[30,35] value="after"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<math><mtext>t<mglyph>g</mglyph></mtext></math>after
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes[0]: Text[13,14] value="t"
          childNodes[1]: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
            childNodes: Text[22,23] value="g"
      childNodes[1]: Text[30,35] value="after"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=6 endOf:name=5 endOf:content=23 flag:selfClosing=false rangeOf:name=[1,5] rangeOf:value=null
        Element[6,23] range=[6,23] startOf:content=13 endOf:name=12 endOf:content=23 flag:selfClosing=false rangeOf:name=[7,12] rangeOf:value=null
          Text[13,14] range=[13,14] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Element[14,23] range=[14,23] startOf:content=22 endOf:name=21 endOf:content=23 flag:selfClosing=false rangeOf:name=[15,21] rangeOf:value=null
            Text[22,23] range=[22,23] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[30,35] range=[30,35] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=6 endOf:name=5 endOf:content=23 flag:selfClosing=false rangeOf:name=[1,5] rangeOf:value=null
        Element[6,23] range=[6,23] startOf:content=13 endOf:name=12 endOf:content=23 flag:selfClosing=false rangeOf:name=[7,12] rangeOf:value=null
          Element[14,23] range=[14,23] startOf:content=22 endOf:name=21 endOf:content=23 flag:selfClosing=false rangeOf:name=[15,21] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes[0]: Text[13,14] value="t"
          childNodes[1]: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
            childNodes: Text[22,23] value="g"
      childNodes[1]: Text[30,35] value="after"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=6 endOf:name=5 endOf:content=23 flag:selfClosing=false rangeOf:name=[1,5] rangeOf:value=null
        Element[6,23] range=[6,23] startOf:content=13 endOf:name=12 endOf:content=23 flag:selfClosing=false rangeOf:name=[7,12] rangeOf:value=null
          Text[13,14] range=[13,14] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Element[14,23] range=[14,23] startOf:content=22 endOf:name=21 endOf:content=23 flag:selfClosing=false rangeOf:name=[15,21] rangeOf:value=null
            Text[22,23] range=[22,23] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[30,35] range=[30,35] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes[0]: Text[13,14] value="t"
          childNodes[1]: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
            childNodes: Text[22,23] value="g"
      childNodes[1]: Text[30,35] value="after"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=6 endOf:name=5 endOf:content=23 flag:selfClosing=false rangeOf:name=[1,5] rangeOf:value=null
        Element[6,23] range=[6,23] startOf:content=13 endOf:name=12 endOf:content=23 flag:selfClosing=false rangeOf:name=[7,12] rangeOf:value=null
          Text[13,14] range=[13,14] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Element[14,23] range=[14,23] startOf:content=22 endOf:name=21 endOf:content=23 flag:selfClosing=false rangeOf:name=[15,21] rangeOf:value=null
            Text[22,23] range=[22,23] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[30,35] range=[30,35] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=6 endOf:name=5 endOf:content=23 flag:selfClosing=false rangeOf:name=[1,5] rangeOf:value=null
        Element[6,23] range=[6,23] startOf:content=13 endOf:name=12 endOf:content=23 flag:selfClosing=false rangeOf:name=[7,12] rangeOf:value=null
          Element[14,23] range=[14,23] startOf:content=22 endOf:name=21 endOf:content=23 flag:selfClosing=false rangeOf:name=[15,21] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=6 endOf:name=5 endOf:content=23 flag:selfClosing=false rangeOf:name=[1,5] rangeOf:value=null
        Element[6,23] range=[6,23] startOf:content=13 endOf:name=12 endOf:content=23 flag:selfClosing=false rangeOf:name=[7,12] rangeOf:value=null
          Element[14,23] range=[14,23] startOf:content=22 endOf:name=21 endOf:content=23 flag:selfClosing=false rangeOf:name=[15,21] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes[0]: Text[13,14] value="t"
          childNodes[1]: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
            childNodes: Text[22,23] value="g"
      childNodes[1]: Text[30,35] value="after"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=6 endOf:name=5 endOf:content=23 flag:selfClosing=false rangeOf:name=[1,5] rangeOf:value=null
        Element[6,23] range=[6,23] startOf:content=13 endOf:name=12 endOf:content=23 flag:selfClosing=false rangeOf:name=[7,12] rangeOf:value=null
          Text[13,14] range=[13,14] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Element[14,23] range=[14,23] startOf:content=22 endOf:name=21 endOf:content=23 flag:selfClosing=false rangeOf:name=[15,21] rangeOf:value=null
            Text[22,23] range=[22,23] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[30,35] range=[30,35] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=6 endOf:name=5 endOf:content=23 flag:selfClosing=false rangeOf:name=[1,5] rangeOf:value=null
        Element[6,23] range=[6,23] startOf:content=13 endOf:name=12 endOf:content=23 flag:selfClosing=false rangeOf:name=[7,12] rangeOf:value=null
          Element[14,23] range=[14,23] startOf:content=22 endOf:name=21 endOf:content=23 flag:selfClosing=false rangeOf:name=[15,21] rangeOf:value=null
```
