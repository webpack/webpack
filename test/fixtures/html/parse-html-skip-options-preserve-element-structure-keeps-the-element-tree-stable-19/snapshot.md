## tokenizes: tokens

```
open[0,7|1,6] text[7,22] close[22,30|24,29] open[30,40|31,39] text[40,49] close[49,60|51,59] end=60
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Text[7,22] value="page & more"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
        childNodes: Text[40,49] value="form\ntext"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<title>page & more</title><textarea>form
text</textarea>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Text[7,22] value="page & more"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
        childNodes: Text[40,49] value="form\ntext"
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
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Text[7,22] range=[7,22] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[30,60] range=[30,60] startOf:content=40 endOf:name=39 endOf:content=49 flag:selfClosing=false rangeOf:name=[31,39] rangeOf:value=null
        Text[40,49] range=[40,49] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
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
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[30,60] range=[30,60] startOf:content=40 endOf:name=39 endOf:content=49 flag:selfClosing=false rangeOf:name=[31,39] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Text[7,22] value="page & more"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
        childNodes: Text[40,49] value="form\ntext"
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
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Text[7,22] range=[7,22] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[30,60] range=[30,60] startOf:content=40 endOf:name=39 endOf:content=49 flag:selfClosing=false rangeOf:name=[31,39] rangeOf:value=null
        Text[40,49] range=[40,49] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Text[7,22] value="page & more"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
        childNodes: Text[40,49] value="form\ntext"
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
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Text[7,22] range=[7,22] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[30,60] range=[30,60] startOf:content=40 endOf:name=39 endOf:content=49 flag:selfClosing=false rangeOf:name=[31,39] rangeOf:value=null
        Text[40,49] range=[40,49] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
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
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[30,60] range=[30,60] startOf:content=40 endOf:name=39 endOf:content=49 flag:selfClosing=false rangeOf:name=[31,39] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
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
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[30,60] range=[30,60] startOf:content=40 endOf:name=39 endOf:content=49 flag:selfClosing=false rangeOf:name=[31,39] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Text[7,22] value="page & more"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
        childNodes: Text[40,49] value="form\ntext"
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
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Text[7,22] range=[7,22] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[30,60] range=[30,60] startOf:content=40 endOf:name=39 endOf:content=49 flag:selfClosing=false rangeOf:name=[31,39] rangeOf:value=null
        Text[40,49] range=[40,49] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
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
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[30,60] range=[30,60] startOf:content=40 endOf:name=39 endOf:content=49 flag:selfClosing=false rangeOf:name=[31,39] rangeOf:value=null
```
