## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] open[7,10|8,9] close[10,14|12,13] open[14,17|15,16] close[17,21|19,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="a" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Element[7,14] name="b" name[8,9] content[10,10] startTag[7,10] endTag[10,14]
      childNodes[2]: Element[14,21] name="i" name[15,16] content[17,17] startTag[14,17] endTag[17,21]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a></a><b></b><i></i>
```

## prints {"visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"b","do":"stop"}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,7] source="<a></a>"
Element[7,14] source="<b></b>" !stop
```
