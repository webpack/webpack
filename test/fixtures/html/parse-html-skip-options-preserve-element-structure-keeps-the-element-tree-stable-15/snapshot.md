## tokenizes: tokens

```
open[0,10|1,9] text[10,11] open[11,18|12,17] close[18,29|20,28] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,18] name="frameset" name[1,9] content[10,18] startTag[0,10]
      childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset
```

## prints {"mode":"minify"}: code

```
<frameset><frame></frameset>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,18] name="frameset" name[1,9] content[10,18] startTag[0,10]
      childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,18] range=[0,18] startOf:content=10 endOf:name=9 endOf:content=18 flag:selfClosing=false rangeOf:name=[1,9] rangeOf:value=null
      Element[11,18] range=[11,18] startOf:content=18 endOf:name=17 endOf:content=18 flag:selfClosing=true rangeOf:name=[12,17] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,18] name="frameset" name[1,9] content[10,18] startTag[0,10]
      childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,18] range=[0,18] startOf:content=10 endOf:name=9 endOf:content=18 flag:selfClosing=false rangeOf:name=[1,9] rangeOf:value=null
      Element[11,18] range=[11,18] startOf:content=18 endOf:name=17 endOf:content=18 flag:selfClosing=true rangeOf:name=[12,17] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,18] name="frameset" name[1,9] content[10,18] startTag[0,10]
      childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,18] range=[0,18] startOf:content=10 endOf:name=9 endOf:content=18 flag:selfClosing=false rangeOf:name=[1,9] rangeOf:value=null
      Element[11,18] range=[11,18] startOf:content=18 endOf:name=17 endOf:content=18 flag:selfClosing=true rangeOf:name=[12,17] rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,18] name="frameset" name[1,9] content[10,18] startTag[0,10]
      childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,18] range=[0,18] startOf:content=10 endOf:name=9 endOf:content=18 flag:selfClosing=false rangeOf:name=[1,9] rangeOf:value=null
      Element[11,18] range=[11,18] startOf:content=18 endOf:name=17 endOf:content=18 flag:selfClosing=true rangeOf:name=[12,17] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,18] name="frameset" name[1,9] content[10,18] startTag[0,10]
      childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,18] range=[0,18] startOf:content=10 endOf:name=9 endOf:content=18 flag:selfClosing=false rangeOf:name=[1,9] rangeOf:value=null
      Element[11,18] range=[11,18] startOf:content=18 endOf:name=17 endOf:content=18 flag:selfClosing=true rangeOf:name=[12,17] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,18] name="frameset" name[1,9] content[10,18] startTag[0,10]
      childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,18] range=[0,18] startOf:content=10 endOf:name=9 endOf:content=18 flag:selfClosing=false rangeOf:name=[1,9] rangeOf:value=null
      Element[11,18] range=[11,18] startOf:content=18 endOf:name=17 endOf:content=18 flag:selfClosing=true rangeOf:name=[12,17] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,18] name="frameset" name[1,9] content[10,18] startTag[0,10]
      childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,18] range=[0,18] startOf:content=10 endOf:name=9 endOf:content=18 flag:selfClosing=false rangeOf:name=[1,9] rangeOf:value=null
      Element[11,18] range=[11,18] startOf:content=18 endOf:name=17 endOf:content=18 flag:selfClosing=true rangeOf:name=[12,17] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,18] name="frameset" name[1,9] content[10,18] startTag[0,10]
      childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-char-in-frameset
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,18] range=[0,18] startOf:content=10 endOf:name=9 endOf:content=18 flag:selfClosing=false rangeOf:name=[1,9] rangeOf:value=null
      Element[11,18] range=[11,18] startOf:content=18 endOf:name=17 endOf:content=18 flag:selfClosing=true rangeOf:name=[12,17] rangeOf:value=null
```
