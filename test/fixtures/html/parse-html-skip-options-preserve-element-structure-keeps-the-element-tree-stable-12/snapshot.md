## tokenizes: tokens

```
open[0,8|1,7] text[8,32] close[32,41|34,40] open[41,48|42,47] text[48,61] close[61,69|63,68] end=69
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
        childNodes: Text[8,32] value="var a = 1 < 2 && '</x>';"
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
        childNodes: Text[48,61] value=".a{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>var a = 1 < 2 && '</x>';</script><style>.a{color:red}</style>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
        childNodes: Text[8,32] value="var a = 1 < 2 && '</x>';"
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
        childNodes: Text[48,61] value=".a{color:red}"
    childNodes[1]: Element[0,0] name="body"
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
      Element[0,41] range=[0,41] startOf:content=8 endOf:name=7 endOf:content=32 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Text[8,32] range=[8,32] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[41,69] range=[41,69] startOf:content=48 endOf:name=47 endOf:content=61 flag:selfClosing=false rangeOf:name=[42,47] rangeOf:value=null
        Text[48,61] range=[48,61] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
    childNodes[1]: Element[0,0] name="body"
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
      Element[0,41] range=[0,41] startOf:content=8 endOf:name=7 endOf:content=32 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
      Element[41,69] range=[41,69] startOf:content=48 endOf:name=47 endOf:content=61 flag:selfClosing=false rangeOf:name=[42,47] rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
        childNodes: Text[8,32] value="var a = 1 < 2 && '</x>';"
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
        childNodes: Text[48,61] value=".a{color:red}"
    childNodes[1]: Element[0,0] name="body"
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
      Element[0,41] range=[0,41] startOf:content=8 endOf:name=7 endOf:content=32 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Text[8,32] range=[8,32] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[41,69] range=[41,69] startOf:content=48 endOf:name=47 endOf:content=61 flag:selfClosing=false rangeOf:name=[42,47] rangeOf:value=null
        Text[48,61] range=[48,61] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
        childNodes: Text[8,32] value="var a = 1 < 2 && '</x>';"
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
        childNodes: Text[48,61] value=".a{color:red}"
    childNodes[1]: Element[0,0] name="body"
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
      Element[0,41] range=[0,41] startOf:content=8 endOf:name=7 endOf:content=32 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Text[8,32] range=[8,32] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[41,69] range=[41,69] startOf:content=48 endOf:name=47 endOf:content=61 flag:selfClosing=false rangeOf:name=[42,47] rangeOf:value=null
        Text[48,61] range=[48,61] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
    childNodes[1]: Element[0,0] name="body"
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
      Element[0,41] range=[0,41] startOf:content=8 endOf:name=7 endOf:content=32 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
      Element[41,69] range=[41,69] startOf:content=48 endOf:name=47 endOf:content=61 flag:selfClosing=false rangeOf:name=[42,47] rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
    childNodes[1]: Element[0,0] name="body"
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
      Element[0,41] range=[0,41] startOf:content=8 endOf:name=7 endOf:content=32 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
      Element[41,69] range=[41,69] startOf:content=48 endOf:name=47 endOf:content=61 flag:selfClosing=false rangeOf:name=[42,47] rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
        childNodes: Text[8,32] value="var a = 1 < 2 && '</x>';"
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
        childNodes: Text[48,61] value=".a{color:red}"
    childNodes[1]: Element[0,0] name="body"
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
      Element[0,41] range=[0,41] startOf:content=8 endOf:name=7 endOf:content=32 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Text[8,32] range=[8,32] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[41,69] range=[41,69] startOf:content=48 endOf:name=47 endOf:content=61 flag:selfClosing=false rangeOf:name=[42,47] rangeOf:value=null
        Text[48,61] range=[48,61] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
      childNodes[1]: Element[41,69] name="style" name[42,47] content[48,61] startTag[41,48] endTag[61,69]
    childNodes[1]: Element[0,0] name="body"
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
      Element[0,41] range=[0,41] startOf:content=8 endOf:name=7 endOf:content=32 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
      Element[41,69] range=[41,69] startOf:content=48 endOf:name=47 endOf:content=61 flag:selfClosing=false rangeOf:name=[42,47] rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```
