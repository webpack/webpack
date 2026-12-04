## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,7|5,6] text[7,8] close[8,12|10,11] text[12,13] end=13
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,13] name="p" name[5,6] content[7,13] startTag[4,7]
        childNodes[0]: Element[0,12] name="b"
          childNodes: Text[7,8] value="2"
        childNodes[1]: Text[12,13] value="3"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:adoption-agency-1.3
```

## prints {"mode":"minify"}: code

```
<b>1</b><p><b>2</b>3
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,13] name="p" name[5,6] content[7,13] startTag[4,7]
        childNodes[0]: Element[0,12] name="b"
          childNodes: Text[7,8] value="2"
        childNodes[1]: Text[12,13] value="3"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:adoption-agency-1.3
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,3] range=[0,3] startOf:content=3 endOf:name=2 endOf:content=3 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,13] range=[4,13] startOf:content=7 endOf:name=6 endOf:content=13 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Element[0,12] range=[0,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[12,13] range=[12,13] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
      childNodes[1]: Element[4,13] name="p" name[5,6] content[7,13] startTag[4,7]
        childNodes: Element[0,12] name="b"
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:adoption-agency-1.3
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,3] range=[0,3] startOf:content=3 endOf:name=2 endOf:content=3 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
      Element[4,13] range=[4,13] startOf:content=7 endOf:name=6 endOf:content=13 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Element[0,12] range=[0,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,13] name="p" name[5,6] content[7,13] startTag[4,7]
        childNodes[0]: Element[0,12] name="b"
          childNodes: Text[7,8] value="2"
        childNodes[1]: Text[12,13] value="3"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:adoption-agency-1.3
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,3] range=[0,3] startOf:content=3 endOf:name=2 endOf:content=3 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,13] range=[4,13] startOf:content=7 endOf:name=6 endOf:content=13 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Element[0,12] range=[0,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[12,13] range=[12,13] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,13] name="p" name[5,6] content[7,13] startTag[4,7]
        childNodes[0]: Element[0,12] name="b"
          childNodes: Text[7,8] value="2"
        childNodes[1]: Text[12,13] value="3"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:adoption-agency-1.3
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,3] range=[0,3] startOf:content=3 endOf:name=2 endOf:content=3 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,13] range=[4,13] startOf:content=7 endOf:name=6 endOf:content=13 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Element[0,12] range=[0,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[12,13] range=[12,13] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
      childNodes[1]: Element[4,13] name="p" name[5,6] content[7,13] startTag[4,7]
        childNodes: Element[0,12] name="b"
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:adoption-agency-1.3
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,3] range=[0,3] startOf:content=3 endOf:name=2 endOf:content=3 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
      Element[4,13] range=[4,13] startOf:content=7 endOf:name=6 endOf:content=13 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Element[0,12] range=[0,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
      childNodes[1]: Element[4,13] name="p" name[5,6] content[7,13] startTag[4,7]
        childNodes: Element[0,12] name="b"
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:adoption-agency-1.3
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,3] range=[0,3] startOf:content=3 endOf:name=2 endOf:content=3 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
      Element[4,13] range=[4,13] startOf:content=7 endOf:name=6 endOf:content=13 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Element[0,12] range=[0,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,13] name="p" name[5,6] content[7,13] startTag[4,7]
        childNodes[0]: Element[0,12] name="b"
          childNodes: Text[7,8] value="2"
        childNodes[1]: Text[12,13] value="3"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:adoption-agency-1.3
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,3] range=[0,3] startOf:content=3 endOf:name=2 endOf:content=3 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,13] range=[4,13] startOf:content=7 endOf:name=6 endOf:content=13 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Element[0,12] range=[0,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[12,13] range=[12,13] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
      childNodes[1]: Element[4,13] name="p" name[5,6] content[7,13] startTag[4,7]
        childNodes: Element[0,12] name="b"
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:adoption-agency-1.3
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,3] range=[0,3] startOf:content=3 endOf:name=2 endOf:content=3 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
      Element[4,13] range=[4,13] startOf:content=7 endOf:name=6 endOf:content=13 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Element[0,12] range=[0,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```
