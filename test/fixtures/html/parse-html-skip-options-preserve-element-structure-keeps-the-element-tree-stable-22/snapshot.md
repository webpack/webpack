## tokenizes: tokens

```
open[0,7|1,6] text[7,16] open[16,20|17,19] text[20,21] close[21,26|23,25] close[26,34|28,33] end=34
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes[0]: Text[7,16] value=" \t"
        childNodes[1]: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
              childNodes: Text[20,21] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-cell-in-table-body
```

## prints {"mode":"minify"}: code

```
<table> 	<td>a</table>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes[0]: Text[7,16] value=" \t"
        childNodes[1]: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
              childNodes: Text[20,21] value="a"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-cell-in-table-body
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,34] range=[0,34] startOf:content=7 endOf:name=6 endOf:content=26 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Text[7,16] range=[7,16] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
          Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
            Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=21 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
              Text[20,21] range=[20,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,34] range=[0,34] startOf:content=7 endOf:name=6 endOf:content=26 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
          Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
            Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=21 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes[0]: Text[7,16] value=" \t"
        childNodes[1]: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
              childNodes: Text[20,21] value="a"
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,34] range=[0,34] startOf:content=7 endOf:name=6 endOf:content=26 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Text[7,16] range=[7,16] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
          Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
            Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=21 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
              Text[20,21] range=[20,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes[0]: Text[7,16] value=" \t"
        childNodes[1]: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
              childNodes: Text[20,21] value="a"
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,34] range=[0,34] startOf:content=7 endOf:name=6 endOf:content=26 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Text[7,16] range=[7,16] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
          Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
            Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=21 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
              Text[20,21] range=[20,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true,"comments":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,34] range=[0,34] startOf:content=7 endOf:name=6 endOf:content=26 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
          Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
            Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=21 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,34] range=[0,34] startOf:content=7 endOf:name=6 endOf:content=26 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
          Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
            Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=21 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes[0]: Text[7,16] value=" \t"
        childNodes[1]: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
              childNodes: Text[20,21] value="a"
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,34] range=[0,34] startOf:content=7 endOf:name=6 endOf:content=26 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Text[7,16] range=[7,16] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
          Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
            Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=21 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
              Text[20,21] range=[20,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-cell-in-table-body
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}},"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,34] range=[0,34] startOf:content=7 endOf:name=6 endOf:content=26 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
          Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=26 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
            Element[16,26] range=[16,26] startOf:content=20 endOf:name=19 endOf:content=21 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
```
