## tokenizes: tokens

```
attr[5,8|10,18|9,10|18,19]" open[0,20|1,4] open[20,24|21,23] end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,20] name="img" selfClosing name[1,4] content[20,20] startTag[0,20]
        attributes: Attribute[5,19] name="src" value="test.png" name[5,8] value[10,18]
      childNodes[1]: Element[20,24] name="br" selfClosing name[21,23] content[24,24] startTag[20,24]
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<img src=test.png><br>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,20] name="img" selfClosing name[1,4] content[20,20] startTag[0,20]
        attributes: Attribute[5,19] name="src" value="test.png" name[5,8] value[10,18]
      childNodes[1]: Element[20,24] name="br" selfClosing name[21,23] content[24,24] startTag[20,24]
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,20] range=[0,20] startOf:content=20 endOf:name=4 endOf:content=20 flag:selfClosing=true rangeOf:name=[1,4] rangeOf:value=null
        Attribute[5,19] range=[5,19] startOf:content=-1 endOf:name=8 endOf:content=-1 flag:selfClosing=false rangeOf:name=[5,8] rangeOf:value=[10,18]
      Element[20,24] range=[20,24] startOf:content=24 endOf:name=23 endOf:content=24 flag:selfClosing=true rangeOf:name=[21,23] rangeOf:value=null
```
