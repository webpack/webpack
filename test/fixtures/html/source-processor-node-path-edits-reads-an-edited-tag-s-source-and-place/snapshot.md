## tokenizes: tokens

```
open[0,3|1,2] text[3,4] attr[7,9|10,11] open[4,12|5,6] text[12,13] close[13,17|15,16] close[17,21|19,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="p" name[1,2] content[3,17] startTag[0,3] endTag[17,21]
        childNodes[0]: Text[3,4] value="\n"
        childNodes[1]: Element[4,17] name="b" name[5,6] content[12,13] startTag[4,12] endTag[13,17]
          attributes: Attribute[7,11] name="id" value="x" name[7,9] value[10,11]
          childNodes: Text[12,13] value="t"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>
<b id="x">t</b></p>
```

## prints {"mode":"minify"}: code

```
<p>
<b id=x>t</b>
```

## prints {"mode":"copy"}: code

```
<p>
<b id=x>t</b></p>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"at":[{"type":"Element","name":"b","do":"setValue","args":["y",{"node":"attributes"}]}]}}: code

```
<p>
<b id="y">t</b></p>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"at":[{"type":"Element","name":"b","do":"setValue","args":["y",{"node":"attributes"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
/Element
Element[0,0] source=""
Element[0,21] source="<p>\n<b id=x>t</b></p>"
Element[4,17] source="<b id=x>t</b>" !setValue
/Element
/Element
/Element
/Element
```
