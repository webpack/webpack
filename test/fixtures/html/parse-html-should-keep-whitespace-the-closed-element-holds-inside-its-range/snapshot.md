## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] text[17,19] close[19,27|21,26] end=27
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[18,19] value="x"
      childNodes[1]: Element[0,27] name="table" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes: Element[7,18] name="colgroup" name[8,16] content[17,18] startTag[7,17]
          childNodes: Text[17,18] value=" "
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[18,19]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"minify"}: code

```
x<table><colgroup> </table>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[18,19] value="x"
      childNodes[1]: Element[0,27] name="table" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes: Element[7,18] name="colgroup" name[8,16] content[17,18] startTag[7,17]
          childNodes: Text[17,18] value=" "
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[18,19]:unexpected-character-implies-table-voodoo
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Text[18,19] range=[18,19] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,27] range=[0,27] startOf:content=7 endOf:name=6 endOf:content=19 flag:selfClosing=false rangeOf:name=[1,6] rangeOf:value=null
        Element[7,18] range=[7,18] startOf:content=17 endOf:name=16 endOf:content=18 flag:selfClosing=false rangeOf:name=[8,16] rangeOf:value=null
          Text[17,18] range=[17,18] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```
