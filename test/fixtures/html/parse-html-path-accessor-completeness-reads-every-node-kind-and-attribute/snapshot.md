## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] open[25,28|26,27] text[28,29] close[29,33|31,32] close[33,44|35,43] attr[49,50|51,52] attr[53,54|56,57|55,56|57,58]" attr[59,60|62,63|61,62|63,64]' attr[65,66|-1,-1] open[44,67|45,48] text[67,68] comment[68,76|72,73|68,72]<!-- open[76,79|77,78] close[79,84|81,82] close[84,90|86,89] end=90
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,44] name="template" name[16,24] content[25,33] startTag[15,25] endTag[33,44]
        content: DocumentFragment[0,0]
          childNodes: Element[25,33] name="p" name[26,27] content[28,29] startTag[25,28] endTag[29,33]
            childNodes: Text[28,29] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[44,90] name="div" name[45,48] content[67,84] startTag[44,67] endTag[84,90]
        attributes[0]: Attribute[49,52] name="a" value="1" name[49,50] value[51,52]
        attributes[1]: Attribute[53,58] name="b" value="2" name[53,54] value[56,57]
        attributes[2]: Attribute[59,64] name="c" value="3" name[59,60] value[62,63]
        attributes[3]: Attribute[65,66] name="d" name[65,66]
        childNodes[0]: Text[67,68] value="x"
        childNodes[1]: Comment[68,76] value="c"
        childNodes[2]: Element[76,84] name="i" name[77,78] content[79,79] startTag[76,79] endTag[79,84]
```

## prints {"mode":"minify"}: code

```
<!doctype html><template><p>t</template><div a=1 b=2 c=3 d>x<i></i></div>
```

## parses {"entry":"SourceProcessor","visit":{"fixture":"defaults"},"check":{"fixture":"logged"}}: visits

```
doc:0:0,0:1,0,1,0:false
doctype:-1:-1:null
template:1:2:0
fragment:0:true:"":""
attr:8:a=1:49,52:49-52:1,49,1,52:51,52:-1:-1:false:0
attr:8:b="2":53,58:53-58:1,53,1,58:56,57:-1:-1:false:0
attr:8:c='3':59,64:59-64:1,59,1,64:62,63:-1:-1:false:0
attr:8:d:65,66:65-66:1,65,1,66:null:-1:-1:false:0
div:<!DOCTYPE:44-90:3/3:5:4:3:false:0:0:0
comment:1:5:<!--c-->:"":0:0:0:-1:-1:null
i:2:79,84:true:false
```

## parses {"entry":"SourceProcessor","visit":{"fixture":"defaults"},"check":{"fixture":"logged"}}: check

```
{"asserted":[["doc:0:0,0:1,0,1,0:false","doctype:-1:-1:null","template:1:2:0","fragment:0:true:\"\":\"\"","attr:8:a=1:49,52:49-52:1,49,1,52:51,52:-1:-1:false:0","attr:8:b=\"2\":53,58:53-58:1,53,1,58:56,57:-1:-1:false:0","attr:8:c='3':59,64:59-64:1,59,1,64:62,63:-1:-1:false:0","attr:8:d:65,66:65-66:1,65,1,66:null:-1:-1:false:0","div:<!DOCTYPE:44-90:3/3:5:4:3:false:0:0:0","comment:1:5:<!--c-->:\"\":0:0:0:-1:-1:null","i:2:79,84:true:false"]]}
```
