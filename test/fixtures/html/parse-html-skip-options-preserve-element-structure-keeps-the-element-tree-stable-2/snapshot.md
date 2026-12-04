## tokenizes: tokens

```
open[0,7|1,6] text[7,10] open[10,14|11,13] text[14,17] close[17,22|19,21] close[22,30|24,29] end=30
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,10] value="foo"
      childNodes[1]: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
              childNodes: Text[14,17] value="bar"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-character-implies-table-voodoo warning[8,9]:unexpected-character-implies-table-voodoo warning[9,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## prints {"mode":"minify"}: code

```
foo<table><td>bar</table>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,10] value="foo"
      childNodes[1]: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
              childNodes: Text[14,17] value="bar"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-character-implies-table-voodoo warning[8,9]:unexpected-character-implies-table-voodoo warning[9,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[7,10] range=[7,10] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
          Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
            Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=17 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
              Text[14,17] range=[14,17] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
          Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
            Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=17 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,10] value="foo"
      childNodes[1]: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
              childNodes: Text[14,17] value="bar"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-character-implies-table-voodoo warning[8,9]:unexpected-character-implies-table-voodoo warning[9,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[7,10] range=[7,10] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
          Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
            Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=17 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
              Text[14,17] range=[14,17] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,10] value="foo"
      childNodes[1]: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
              childNodes: Text[14,17] value="bar"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-character-implies-table-voodoo warning[8,9]:unexpected-character-implies-table-voodoo warning[9,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[7,10] range=[7,10] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
          Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
            Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=17 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
              Text[14,17] range=[14,17] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
          Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
            Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=17 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
          Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
            Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=17 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,10] value="foo"
      childNodes[1]: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
              childNodes: Text[14,17] value="bar"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-character-implies-table-voodoo warning[8,9]:unexpected-character-implies-table-voodoo warning[9,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[7,10] range=[7,10] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
          Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
            Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=17 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
              Text[14,17] range=[14,17] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[10,22] name="tbody" name[11,13] content[14,22]
          childNodes: Element[10,22] name="tr" name[11,13] content[14,22]
            childNodes: Element[10,22] name="td" name[11,13] content[14,17] startTag[10,14] endTag[17,22]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-character-implies-table-voodoo warning[10,14]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,30] range=[0,30] startOf:content=7 endOf:name=6 endOf:content=22 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
          Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=22 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
            Element[10,22] range=[10,22] startOf:content=14 endOf:name=13 endOf:content=17 flag:selfClosing=false rangeOf:name=[11,13] rangeOf:value=null
```
