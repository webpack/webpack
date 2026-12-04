## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,42|35,41] open[42,50|43,49] attr[56,58|59,60] open[50,61|51,55] text[61,62] close[62,69|64,68] end=69
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,69] name="select" name[1,7] content[8,69] startTag[0,8]
        childNodes[0]: Element[8,42] name="button" name[9,15] content[16,33] startTag[8,16] endTag[33,42]
          childNodes: Element[16,33] name="selectedcontent" name[17,32] content[33,33] startTag[16,33]
            childNodes: Element[50,69] name="span" name[51,55] content[61,62] startTag[50,61] endTag[62,69]
              attributes: Attribute[-1,-1] name="id" value="x"
              childNodes: Text[61,62] value="Y"
        childNodes[1]: Element[42,69] name="option" name[43,49] content[50,69] startTag[42,50]
          childNodes: Element[50,69] name="span" name[51,55] content[61,62] startTag[50,61] endTag[62,69]
            attributes: Attribute[56,60] name="id" value="x" name[56,58] value[59,60]
            childNodes: Text[61,62] value="Y"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[33,42]:end-tag-too-early warning[69,69]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<select><button><selectedcontent></selectedcontent></button><option><span id=x>Y</span></select>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,69] name="select" name[1,7] content[8,69] startTag[0,8]
        childNodes[0]: Element[8,42] name="button" name[9,15] content[16,33] startTag[8,16] endTag[33,42]
          childNodes: Element[16,33] name="selectedcontent" name[17,32] content[33,33] startTag[16,33]
            childNodes: Element[50,69] name="span" name[51,55] content[61,62] startTag[50,61] endTag[62,69]
              attributes: Attribute[-1,-1] name="id" value="x"
              childNodes: Text[61,62] value="Y"
        childNodes[1]: Element[42,69] name="option" name[43,49] content[50,69] startTag[42,50]
          childNodes: Element[50,69] name="span" name[51,55] content[61,62] startTag[50,61] endTag[62,69]
            attributes: Attribute[56,60] name="id" value="x" name[56,58] value[59,60]
            childNodes: Text[61,62] value="Y"
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[33,42]:end-tag-too-early warning[69,69]:expected-closing-tag-but-got-eof
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,69] range=[0,69] startOf:content=8 endOf:name=7 endOf:content=69 flag:selfClosing=false rangeOf:name=[1,7] rangeOf:value=null
        Element[8,42] range=[8,42] startOf:content=16 endOf:name=15 endOf:content=33 flag:selfClosing=false rangeOf:name=[9,15] rangeOf:value=null
          Element[16,33] range=[16,33] startOf:content=33 endOf:name=32 endOf:content=33 flag:selfClosing=false rangeOf:name=[17,32] rangeOf:value=null
            Element[50,69] range=[50,69] startOf:content=61 endOf:name=55 endOf:content=62 flag:selfClosing=false rangeOf:name=[51,55] rangeOf:value=null
              Text[61,62] range=[61,62] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
              Attribute[-1,-1] range=[-1,-1] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[42,69] range=[42,69] startOf:content=50 endOf:name=49 endOf:content=69 flag:selfClosing=false rangeOf:name=[43,49] rangeOf:value=null
          Element[50,69] range=[50,69] startOf:content=61 endOf:name=55 endOf:content=62 flag:selfClosing=false rangeOf:name=[51,55] rangeOf:value=null
            Text[61,62] range=[61,62] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
            Attribute[56,60] range=[56,60] startOf:content=-1 endOf:name=58 endOf:content=-1 flag:selfClosing=false rangeOf:name=[56,58] rangeOf:value=[59,60]
```
