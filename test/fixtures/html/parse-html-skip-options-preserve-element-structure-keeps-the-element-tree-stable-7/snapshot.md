## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,7|5,6] text[7,8] open[8,11|9,10] text[11,12] end=12
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
        childNodes: Text[7,8] value="2"
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
        childNodes: Text[11,12] value="3"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,7]:unexpected-start-tag-implies-end-tag warning[8,11]:unexpected-start-tag-implies-end-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<a>1</a><a>2</a><a>3</a>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
        childNodes: Text[7,8] value="2"
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
        childNodes: Text[11,12] value="3"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,7]:unexpected-start-tag-implies-end-tag warning[8,11]:unexpected-start-tag-implies-end-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,7] range=[0,7] startOf:content=3 endOf:name=2 endOf:content=7 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,11] range=[4,11] startOf:content=7 endOf:name=6 endOf:content=11 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
        Text[11,12] range=[11,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,7]:unexpected-start-tag-implies-end-tag warning[8,11]:unexpected-start-tag-implies-end-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,7] range=[0,7] startOf:content=3 endOf:name=2 endOf:content=7 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
      Element[4,11] range=[4,11] startOf:content=7 endOf:name=6 endOf:content=11 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
      Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
        childNodes: Text[7,8] value="2"
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
        childNodes: Text[11,12] value="3"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,7]:unexpected-start-tag-implies-end-tag warning[8,11]:unexpected-start-tag-implies-end-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,7] range=[0,7] startOf:content=3 endOf:name=2 endOf:content=7 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,11] range=[4,11] startOf:content=7 endOf:name=6 endOf:content=11 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
        Text[11,12] range=[11,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
        childNodes: Text[7,8] value="2"
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
        childNodes: Text[11,12] value="3"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,7]:unexpected-start-tag-implies-end-tag warning[8,11]:unexpected-start-tag-implies-end-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,7] range=[0,7] startOf:content=3 endOf:name=2 endOf:content=7 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,11] range=[4,11] startOf:content=7 endOf:name=6 endOf:content=11 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
        Text[11,12] range=[11,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,7]:unexpected-start-tag-implies-end-tag warning[8,11]:unexpected-start-tag-implies-end-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,7] range=[0,7] startOf:content=3 endOf:name=2 endOf:content=7 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
      Element[4,11] range=[4,11] startOf:content=7 endOf:name=6 endOf:content=11 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
      Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,7]:unexpected-start-tag-implies-end-tag warning[8,11]:unexpected-start-tag-implies-end-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,7] range=[0,7] startOf:content=3 endOf:name=2 endOf:content=7 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
      Element[4,11] range=[4,11] startOf:content=7 endOf:name=6 endOf:content=11 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
      Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
        childNodes: Text[7,8] value="2"
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
        childNodes: Text[11,12] value="3"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,7]:unexpected-start-tag-implies-end-tag warning[8,11]:unexpected-start-tag-implies-end-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,7] range=[0,7] startOf:content=3 endOf:name=2 endOf:content=7 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,4] range=[3,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,11] range=[4,11] startOf:content=7 endOf:name=6 endOf:content=11 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
        Text[7,8] range=[7,8] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
        Text[11,12] range=[11,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,7] startTag[0,3]
      childNodes[1]: Element[4,11] name="a" name[5,6] content[7,11] startTag[4,7]
      childNodes[2]: Element[8,12] name="a" name[9,10] content[11,12] startTag[8,11]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,7]:unexpected-start-tag-implies-end-tag warning[8,11]:unexpected-start-tag-implies-end-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,7] range=[0,7] startOf:content=3 endOf:name=2 endOf:content=7 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
      Element[4,11] range=[4,11] startOf:content=7 endOf:name=6 endOf:content=11 flag:selfClosing=false rangeOf:name=[5,6] rangeOf:value=null
      Element[8,12] range=[8,12] startOf:content=11 endOf:name=10 endOf:content=12 flag:selfClosing=false rangeOf:name=[9,10] rangeOf:value=null
```
