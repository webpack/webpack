## tokenizes: tokens

```
open[0,3|1,2] text[3,6] open[6,9|7,8] text[9,12] open[12,16|13,15] open[16,20|17,19] text[20,21] open[21,25|22,24] text[25,26] close[26,31|28,30] open[31,35|32,34] end=35
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,6] name="p" name[1,2] content[3,6] startTag[0,3]
        childNodes: Text[3,6] value="one"
      childNodes[1]: Element[6,12] name="p" name[7,8] content[9,12] startTag[6,9]
        childNodes: Text[9,12] value="two"
      childNodes[2]: Element[12,31] name="ul" name[13,15] content[16,26] startTag[12,16] endTag[26,31]
        childNodes[0]: Element[16,21] name="li" name[17,19] content[20,21] startTag[16,20]
          childNodes: Text[20,21] value="a"
        childNodes[1]: Element[21,26] name="li" name[22,24] content[25,26] startTag[21,25]
          childNodes: Text[25,26] value="b"
      childNodes[3]: Element[31,35] name="br" selfClosing name[32,34] content[35,35] startTag[31,35]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p>one<p>two<ul><li>a<li>b</ul><br>
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,6] name="p" name[1,2] content[3,6] startTag[0,3]
        childNodes: Text[3,6] value="one"
      childNodes[1]: Element[6,12] name="p" name[7,8] content[9,12] startTag[6,9]
        childNodes: Text[9,12] value="two"
      childNodes[2]: Element[12,31] name="ul" name[13,15] content[16,26] startTag[12,16] endTag[26,31]
        childNodes[0]: Element[16,21] name="li" name[17,19] content[20,21] startTag[16,20]
          childNodes: Text[20,21] value="a"
        childNodes[1]: Element[21,26] name="li" name[22,24] content[25,26] startTag[21,25]
          childNodes: Text[25,26] value="b"
      childNodes[3]: Element[31,35] name="br" selfClosing name[32,34] content[35,35] startTag[31,35]
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## parses {"fields":["range","startOf:content","endOf:name","endOf:content","flag:selfClosing","rangeOf:name","rangeOf:value"]}: fields

```
Document[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
  Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
    Element[0,0] range=[0,0] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[0,6] range=[0,6] startOf:content=3 endOf:name=2 endOf:content=6 flag:selfClosing=false rangeOf:name=[1,2] rangeOf:value=null
        Text[3,6] range=[3,6] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[6,12] range=[6,12] startOf:content=9 endOf:name=8 endOf:content=12 flag:selfClosing=false rangeOf:name=[7,8] rangeOf:value=null
        Text[9,12] range=[9,12] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[12,31] range=[12,31] startOf:content=16 endOf:name=15 endOf:content=26 flag:selfClosing=false rangeOf:name=[13,15] rangeOf:value=null
        Element[16,21] range=[16,21] startOf:content=20 endOf:name=19 endOf:content=21 flag:selfClosing=false rangeOf:name=[17,19] rangeOf:value=null
          Text[20,21] range=[20,21] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
        Element[21,26] range=[21,26] startOf:content=25 endOf:name=24 endOf:content=26 flag:selfClosing=false rangeOf:name=[22,24] rangeOf:value=null
          Text[25,26] range=[25,26] startOf:content=-1 endOf:name=-1 endOf:content=-1 flag:selfClosing=false rangeOf:name=null rangeOf:value=null
      Element[31,35] range=[31,35] startOf:content=35 endOf:name=34 endOf:content=35 flag:selfClosing=true rangeOf:name=[32,34] rangeOf:value=null
```
