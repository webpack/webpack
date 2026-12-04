## tokenizes: tokens

```
open[0,8|1,7] text[8,9] open[9,17|10,16] text[17,18] close[18,27|20,26] text[27,28] close[28,37|30,36] end=37
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes[0]: Text[8,9] value="x"
        childNodes[1]: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
          childNodes: Text[17,18] value="y"
        childNodes[2]: Text[27,28] value="z"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<select>x<option>y</option>z</select>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes[0]: Text[8,9] value="x"
        childNodes[1]: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
          childNodes: Text[17,18] value="y"
        childNodes[2]: Text[27,28] value="z"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,37] range=[0,37] startOf:content=8 endOf:name=7 endOf:content=28 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Text[8,9] range=[8,9] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[9,27] range=[9,27] startOf:content=17 endOf:name=16 endOf:content=18 flag:selfClosing=false rangeOf:name=[10,16] rangeOf:value=null
          Text[17,18] range=[17,18] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[27,28] range=[27,28] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,37] range=[0,37] startOf:content=8 endOf:name=7 endOf:content=28 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Element[9,27] range=[9,27] startOf:content=17 endOf:name=16 endOf:content=18 flag:selfClosing=false rangeOf:name=[10,16] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes[0]: Text[8,9] value="x"
        childNodes[1]: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
          childNodes: Text[17,18] value="y"
        childNodes[2]: Text[27,28] value="z"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,37] range=[0,37] startOf:content=8 endOf:name=7 endOf:content=28 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Text[8,9] range=[8,9] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[9,27] range=[9,27] startOf:content=17 endOf:name=16 endOf:content=18 flag:selfClosing=false rangeOf:name=[10,16] rangeOf:value=null
          Text[17,18] range=[17,18] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[27,28] range=[27,28] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes[0]: Text[8,9] value="x"
        childNodes[1]: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
          childNodes: Text[17,18] value="y"
        childNodes[2]: Text[27,28] value="z"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,37] range=[0,37] startOf:content=8 endOf:name=7 endOf:content=28 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Text[8,9] range=[8,9] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[9,27] range=[9,27] startOf:content=17 endOf:name=16 endOf:content=18 flag:selfClosing=false rangeOf:name=[10,16] rangeOf:value=null
          Text[17,18] range=[17,18] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[27,28] range=[27,28] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,37] range=[0,37] startOf:content=8 endOf:name=7 endOf:content=28 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Element[9,27] range=[9,27] startOf:content=17 endOf:name=16 endOf:content=18 flag:selfClosing=false rangeOf:name=[10,16] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,37] range=[0,37] startOf:content=8 endOf:name=7 endOf:content=28 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Element[9,27] range=[9,27] startOf:content=17 endOf:name=16 endOf:content=18 flag:selfClosing=false rangeOf:name=[10,16] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes[0]: Text[8,9] value="x"
        childNodes[1]: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
          childNodes: Text[17,18] value="y"
        childNodes[2]: Text[27,28] value="z"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,37] range=[0,37] startOf:content=8 endOf:name=7 endOf:content=28 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Text[8,9] range=[8,9] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[9,27] range=[9,27] startOf:content=17 endOf:name=16 endOf:content=18 flag:selfClosing=false rangeOf:name=[10,16] rangeOf:value=null
          Text[17,18] range=[17,18] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Text[27,28] range=[27,28] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="select" name[1,7] content[8,28] startTag[0,8] endTag[28,37]
        childNodes: Element[9,27] name="option" name[10,16] content[17,18] startTag[9,17] endTag[18,27]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,37] range=[0,37] startOf:content=8 endOf:name=7 endOf:content=28 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Element[9,27] range=[9,27] startOf:content=17 endOf:name=16 endOf:content=18 flag:selfClosing=false rangeOf:name=[10,16] rangeOf:value=null
```
