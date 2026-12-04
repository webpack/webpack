## tokenizes: tokens

```
attr[3,7|8,13] open[0,14|1,2] open[14,19|15,18] text[19,20] close[20,24|22,23] end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,14] name="a" name[1,2] content[14,14] startTag[0,14]
        attributes: Attribute[3,13] name="href" value="x.png" name[3,7] value[8,13]
      childNodes[1]: Element[14,24] name="div" name[15,18] content[19,24] startTag[14,19]
        childNodes: Element[0,24] name="a"
          attributes: Attribute[-1,-1] name="href" value="x.png"
          childNodes: Text[19,20] value="y"
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag warning[20,24]:adoption-agency-1.3 warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<a href=x.png></a><div><a href=x.png>y</a></div>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,14] name="a" name[1,2] content[14,14] startTag[0,14]
        attributes: Attribute[3,13] name="href" value="x.png" name[3,7] value[8,13]
      childNodes[1]: Element[14,24] name="div" name[15,18] content[19,24] startTag[14,19]
        childNodes: Element[0,24] name="a"
          attributes: Attribute[-1,-1] name="href" value="x.png"
          childNodes: Text[19,20] value="y"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,14]:expected-doctype-but-got-start-tag warning[20,24]:adoption-agency-1.3 warning[24,24]:expected-closing-tag-but-got-eof
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,14] range=[0,14] startOf:content=14 endOf:name=2 endOf:content=14 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Attribute[3,13] range=[3,13] startOf:content=-1 endOf:name=7 endOf:content=-1 flag:selfClosing=false rangeOf:name=[3,7] rangeOf:value=[8,13]
      Element[14,24] range=[14,24] startOf:content=19 endOf:name=18 endOf:content=24 flag:selfClosing=false rangeOf:name=[15,18] rangeOf:value=null
        Element[0,24] range=[0,24] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Text[19,20] range=[19,20] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
          Attribute[-1,-1] range=[-1,-1] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
```
