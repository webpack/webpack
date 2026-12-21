## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] close[6,10|8,9] close[10,14|12,13] open[14,17|15,16] close[17,21|19,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,14] name="p" name[1,2] content[3,10] startTag[0,3] endTag[10,14]
        childNodes: Element[3,10] name="a" name[4,5] content[6,6] startTag[3,6] endTag[6,10]
      childNodes[1]: Element[14,21] name="b" name[15,16] content[17,17] startTag[14,17] endTag[17,21]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p><a></a></p><b></b>
```

## prints {"visit":{"types":["Element"],"fields":["source"],"at":[{"type":"Element","on":"exit","name":"a","do":"stop"}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
/Element
Element[0,0] source=""
Element[0,14] source="<p><a></a></p>"
Element[3,10] source="<a></a>"
/Element !stop
```
