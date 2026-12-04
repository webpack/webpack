## tokenizes: tokens

```
text[0,4] open[4,11|5,10] open[11,18|12,17] open[18,22|19,21] text[22,26] open[26,30|27,29] text[30,34] close[34,42|36,41] text[42,47] end=47
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,4] value="textcell"
      childNodes[1]: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
              childNodes: Text[30,34] value="real"
      childNodes[2]: Text[42,47] value="after"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,23]:unexpected-character-implies-table-voodoo warning[23,24]:unexpected-character-implies-table-voodoo warning[24,25]:unexpected-character-implies-table-voodoo warning[25,26]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"minify"}: code

```
textcell<table><tr><td>real</table>after
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,4] value="textcell"
      childNodes[1]: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
              childNodes: Text[30,34] value="real"
      childNodes[2]: Text[42,47] value="after"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,23]:unexpected-character-implies-table-voodoo warning[23,24]:unexpected-character-implies-table-voodoo warning[24,25]:unexpected-character-implies-table-voodoo warning[25,26]:unexpected-character-implies-table-voodoo
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[0,4] range=[0,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,42] range=[4,42] startOf:content=11 endOf:name=10 endOf:content=34 flag:selfClosing=false rangeOf:name=[5,10] rangeOf:value=null
        Element[11,42] range=[11,42] startOf:content=18 endOf:name=17 endOf:content=42 flag:selfClosing=false rangeOf:name=[12,17] rangeOf:value=null
          Element[18,42] range=[18,42] startOf:content=22 endOf:name=21 endOf:content=42 flag:selfClosing=false rangeOf:name=[19,21] rangeOf:value=null
            Element[26,42] range=[26,42] startOf:content=30 endOf:name=29 endOf:content=42 flag:selfClosing=false rangeOf:name=[27,29] rangeOf:value=null
              Text[30,34] range=[30,34] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[42,47] range=[42,47] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,26]:unexpected-character-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,42] range=[4,42] startOf:content=11 endOf:name=10 endOf:content=34 flag:selfClosing=false rangeOf:name=[5,10] rangeOf:value=null
        Element[11,42] range=[11,42] startOf:content=18 endOf:name=17 endOf:content=42 flag:selfClosing=false rangeOf:name=[12,17] rangeOf:value=null
          Element[18,42] range=[18,42] startOf:content=22 endOf:name=21 endOf:content=42 flag:selfClosing=false rangeOf:name=[19,21] rangeOf:value=null
            Element[26,42] range=[26,42] startOf:content=30 endOf:name=29 endOf:content=42 flag:selfClosing=false rangeOf:name=[27,29] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,4] value="textcell"
      childNodes[1]: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
              childNodes: Text[30,34] value="real"
      childNodes[2]: Text[42,47] value="after"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,23]:unexpected-character-implies-table-voodoo warning[23,24]:unexpected-character-implies-table-voodoo warning[24,25]:unexpected-character-implies-table-voodoo warning[25,26]:unexpected-character-implies-table-voodoo
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[0,4] range=[0,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,42] range=[4,42] startOf:content=11 endOf:name=10 endOf:content=34 flag:selfClosing=false rangeOf:name=[5,10] rangeOf:value=null
        Element[11,42] range=[11,42] startOf:content=18 endOf:name=17 endOf:content=42 flag:selfClosing=false rangeOf:name=[12,17] rangeOf:value=null
          Element[18,42] range=[18,42] startOf:content=22 endOf:name=21 endOf:content=42 flag:selfClosing=false rangeOf:name=[19,21] rangeOf:value=null
            Element[26,42] range=[26,42] startOf:content=30 endOf:name=29 endOf:content=42 flag:selfClosing=false rangeOf:name=[27,29] rangeOf:value=null
              Text[30,34] range=[30,34] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[42,47] range=[42,47] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,4] value="textcell"
      childNodes[1]: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
              childNodes: Text[30,34] value="real"
      childNodes[2]: Text[42,47] value="after"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,23]:unexpected-character-implies-table-voodoo warning[23,24]:unexpected-character-implies-table-voodoo warning[24,25]:unexpected-character-implies-table-voodoo warning[25,26]:unexpected-character-implies-table-voodoo
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[0,4] range=[0,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,42] range=[4,42] startOf:content=11 endOf:name=10 endOf:content=34 flag:selfClosing=false rangeOf:name=[5,10] rangeOf:value=null
        Element[11,42] range=[11,42] startOf:content=18 endOf:name=17 endOf:content=42 flag:selfClosing=false rangeOf:name=[12,17] rangeOf:value=null
          Element[18,42] range=[18,42] startOf:content=22 endOf:name=21 endOf:content=42 flag:selfClosing=false rangeOf:name=[19,21] rangeOf:value=null
            Element[26,42] range=[26,42] startOf:content=30 endOf:name=29 endOf:content=42 flag:selfClosing=false rangeOf:name=[27,29] rangeOf:value=null
              Text[30,34] range=[30,34] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[42,47] range=[42,47] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,26]:unexpected-character-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,42] range=[4,42] startOf:content=11 endOf:name=10 endOf:content=34 flag:selfClosing=false rangeOf:name=[5,10] rangeOf:value=null
        Element[11,42] range=[11,42] startOf:content=18 endOf:name=17 endOf:content=42 flag:selfClosing=false rangeOf:name=[12,17] rangeOf:value=null
          Element[18,42] range=[18,42] startOf:content=22 endOf:name=21 endOf:content=42 flag:selfClosing=false rangeOf:name=[19,21] rangeOf:value=null
            Element[26,42] range=[26,42] startOf:content=30 endOf:name=29 endOf:content=42 flag:selfClosing=false rangeOf:name=[27,29] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,26]:unexpected-character-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,42] range=[4,42] startOf:content=11 endOf:name=10 endOf:content=34 flag:selfClosing=false rangeOf:name=[5,10] rangeOf:value=null
        Element[11,42] range=[11,42] startOf:content=18 endOf:name=17 endOf:content=42 flag:selfClosing=false rangeOf:name=[12,17] rangeOf:value=null
          Element[18,42] range=[18,42] startOf:content=22 endOf:name=21 endOf:content=42 flag:selfClosing=false rangeOf:name=[19,21] rangeOf:value=null
            Element[26,42] range=[26,42] startOf:content=30 endOf:name=29 endOf:content=42 flag:selfClosing=false rangeOf:name=[27,29] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,4] value="textcell"
      childNodes[1]: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
              childNodes: Text[30,34] value="real"
      childNodes[2]: Text[42,47] value="after"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,23]:unexpected-character-implies-table-voodoo warning[23,24]:unexpected-character-implies-table-voodoo warning[24,25]:unexpected-character-implies-table-voodoo warning[25,26]:unexpected-character-implies-table-voodoo
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[0,4] range=[0,4] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,42] range=[4,42] startOf:content=11 endOf:name=10 endOf:content=34 flag:selfClosing=false rangeOf:name=[5,10] rangeOf:value=null
        Element[11,42] range=[11,42] startOf:content=18 endOf:name=17 endOf:content=42 flag:selfClosing=false rangeOf:name=[12,17] rangeOf:value=null
          Element[18,42] range=[18,42] startOf:content=22 endOf:name=21 endOf:content=42 flag:selfClosing=false rangeOf:name=[19,21] rangeOf:value=null
            Element[26,42] range=[26,42] startOf:content=30 endOf:name=29 endOf:content=42 flag:selfClosing=false rangeOf:name=[27,29] rangeOf:value=null
              Text[30,34] range=[30,34] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[42,47] range=[42,47] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[4,42] name="table" name[5,10] content[11,34] startTag[4,11] endTag[34,42]
        childNodes: Element[11,42] name="tbody" name[12,17] content[18,42] startTag[11,18]
          childNodes: Element[18,42] name="tr" name[19,21] content[22,42] startTag[18,22]
            childNodes: Element[26,42] name="td" name[27,29] content[30,42] startTag[26,30]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,4]:expected-doctype-but-got-chars warning[22,26]:unexpected-character-implies-table-voodoo
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[4,42] range=[4,42] startOf:content=11 endOf:name=10 endOf:content=34 flag:selfClosing=false rangeOf:name=[5,10] rangeOf:value=null
        Element[11,42] range=[11,42] startOf:content=18 endOf:name=17 endOf:content=42 flag:selfClosing=false rangeOf:name=[12,17] rangeOf:value=null
          Element[18,42] range=[18,42] startOf:content=22 endOf:name=21 endOf:content=42 flag:selfClosing=false rangeOf:name=[19,21] rangeOf:value=null
            Element[26,42] range=[26,42] startOf:content=30 endOf:name=29 endOf:content=42 flag:selfClosing=false rangeOf:name=[27,29] rangeOf:value=null
```
