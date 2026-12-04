## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] text[11,15] close[15,21|17,20] end=21
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[5,15] startTag[0,5] endTag[15,21]
        childNodes: Element[5,15] name="span" name[6,10] content[11,15] startTag[5,11]
          childNodes: Text[11,15] value="text"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[15,21]:end-tag-too-early
```

## prints {"mode":"minify"}: code

```
<div><span>text</span></div>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[5,15] startTag[0,5] endTag[15,21]
        childNodes: Element[5,15] name="span" name[6,10] content[11,15] startTag[5,11]
          childNodes: Text[11,15] value="text"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[15,21]:end-tag-too-early
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,21] range=[0,21] startOf:content=5 endOf:name=4 endOf:content=15 flag:selfClosing=false rangeOf:name=[1,4] rangeOf:value=null
        Element[5,15] range=[5,15] startOf:content=11 endOf:name=10 endOf:content=15 flag:selfClosing=false rangeOf:name=[6,10] rangeOf:value=null
          Text[11,15] range=[11,15] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```
