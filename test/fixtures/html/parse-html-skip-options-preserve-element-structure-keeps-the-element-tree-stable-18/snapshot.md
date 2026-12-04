## tokenizes: tokens

```
text[0,2] open[2,8|3,7] text[8,10] open[10,16|11,15] text[16,18] close[18,25|20,24] text[25,27] open[27,33|28,32] text[33,52] close[52,59|54,58] text[59,60] close[60,67|62,66] end=67
```

## parses: tree

```
Document[0,0]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
      childNodes: Text[16,18] value="  "
    childNodes[1]: Text[25,27] value="  "
    childNodes[2]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
      childNodes: Text[33,60] value=" a & b < c  "
```

## parses: errors

```
warning[2,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<head></head><body> a & b < c  </body></html>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
      childNodes: Text[16,18] value="  "
    childNodes[1]: Text[25,27] value="  "
    childNodes[2]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
      childNodes: Text[33,60] value=" a & b < c  "
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[2,8]:expected-doctype-but-got-start-tag
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[2,67] range=[2,67] startOf:content=8 endOf:name=7 endOf:content=60 flag:selfClosing=false rangeOf:name=[3,7] rangeOf:value=null
    Element[10,18] range=[10,18] startOf:content=16 endOf:name=15 endOf:content=18 flag:selfClosing=false rangeOf:name=[11,15] rangeOf:value=null
      Text[16,18] range=[16,18] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Text[25,27] range=[25,27] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[27,67] range=[27,67] startOf:content=33 endOf:name=32 endOf:content=67 flag:selfClosing=false rangeOf:name=[28,32] rangeOf:value=null
      Text[33,60] range=[33,60] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
    childNodes[1]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[2,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[2,67] range=[2,67] startOf:content=8 endOf:name=7 endOf:content=60 flag:selfClosing=false rangeOf:name=[3,7] rangeOf:value=null
    Element[10,18] range=[10,18] startOf:content=16 endOf:name=15 endOf:content=18 flag:selfClosing=false rangeOf:name=[11,15] rangeOf:value=null
    Element[27,67] range=[27,67] startOf:content=33 endOf:name=32 endOf:content=67 flag:selfClosing=false rangeOf:name=[28,32] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
      childNodes: Text[16,18] value="  "
    childNodes[1]: Text[25,27] value="  "
    childNodes[2]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
      childNodes: Text[33,60] value=" a & b < c  "
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[2,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[2,67] range=[2,67] startOf:content=8 endOf:name=7 endOf:content=60 flag:selfClosing=false rangeOf:name=[3,7] rangeOf:value=null
    Element[10,18] range=[10,18] startOf:content=16 endOf:name=15 endOf:content=18 flag:selfClosing=false rangeOf:name=[11,15] rangeOf:value=null
      Text[16,18] range=[16,18] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Text[25,27] range=[25,27] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[27,67] range=[27,67] startOf:content=33 endOf:name=32 endOf:content=67 flag:selfClosing=false rangeOf:name=[28,32] rangeOf:value=null
      Text[33,60] range=[33,60] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
      childNodes: Text[16,18] value="  "
    childNodes[1]: Text[25,27] value="  "
    childNodes[2]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
      childNodes: Text[33,60] value=" a & b < c  "
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[2,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[2,67] range=[2,67] startOf:content=8 endOf:name=7 endOf:content=60 flag:selfClosing=false rangeOf:name=[3,7] rangeOf:value=null
    Element[10,18] range=[10,18] startOf:content=16 endOf:name=15 endOf:content=18 flag:selfClosing=false rangeOf:name=[11,15] rangeOf:value=null
      Text[16,18] range=[16,18] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Text[25,27] range=[25,27] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[27,67] range=[27,67] startOf:content=33 endOf:name=32 endOf:content=67 flag:selfClosing=false rangeOf:name=[28,32] rangeOf:value=null
      Text[33,60] range=[33,60] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
    childNodes[1]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[2,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[2,67] range=[2,67] startOf:content=8 endOf:name=7 endOf:content=60 flag:selfClosing=false rangeOf:name=[3,7] rangeOf:value=null
    Element[10,18] range=[10,18] startOf:content=16 endOf:name=15 endOf:content=18 flag:selfClosing=false rangeOf:name=[11,15] rangeOf:value=null
    Element[27,67] range=[27,67] startOf:content=33 endOf:name=32 endOf:content=67 flag:selfClosing=false rangeOf:name=[28,32] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
    childNodes[1]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[2,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[2,67] range=[2,67] startOf:content=8 endOf:name=7 endOf:content=60 flag:selfClosing=false rangeOf:name=[3,7] rangeOf:value=null
    Element[10,18] range=[10,18] startOf:content=16 endOf:name=15 endOf:content=18 flag:selfClosing=false rangeOf:name=[11,15] rangeOf:value=null
    Element[27,67] range=[27,67] startOf:content=33 endOf:name=32 endOf:content=67 flag:selfClosing=false rangeOf:name=[28,32] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
      childNodes: Text[16,18] value="  "
    childNodes[1]: Text[25,27] value="  "
    childNodes[2]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
      childNodes: Text[33,60] value=" a & b < c  "
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[2,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[2,67] range=[2,67] startOf:content=8 endOf:name=7 endOf:content=60 flag:selfClosing=false rangeOf:name=[3,7] rangeOf:value=null
    Element[10,18] range=[10,18] startOf:content=16 endOf:name=15 endOf:content=18 flag:selfClosing=false rangeOf:name=[11,15] rangeOf:value=null
      Text[16,18] range=[16,18] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Text[25,27] range=[25,27] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[27,67] range=[27,67] startOf:content=33 endOf:name=32 endOf:content=67 flag:selfClosing=false rangeOf:name=[28,32] rangeOf:value=null
      Text[33,60] range=[33,60] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[2,67] name="html" name[3,7] content[8,60] startTag[2,8] endTag[60,67]
    childNodes[0]: Element[10,18] name="head" name[11,15] content[16,18] startTag[10,16]
    childNodes[1]: Element[27,67] name="body" name[28,32] content[33,67] startTag[27,33]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[2,8]:expected-doctype-but-got-start-tag
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[2,67] range=[2,67] startOf:content=8 endOf:name=7 endOf:content=60 flag:selfClosing=false rangeOf:name=[3,7] rangeOf:value=null
    Element[10,18] range=[10,18] startOf:content=16 endOf:name=15 endOf:content=18 flag:selfClosing=false rangeOf:name=[11,15] rangeOf:value=null
    Element[27,67] range=[27,67] startOf:content=33 endOf:name=32 endOf:content=67 flag:selfClosing=false rangeOf:name=[28,32] rangeOf:value=null
```
