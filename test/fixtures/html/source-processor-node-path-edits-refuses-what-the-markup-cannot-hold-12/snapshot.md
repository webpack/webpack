## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] close[8,12|10,11] open[12,15|13,14] close[15,19|17,18] open[19,22|20,21] close[22,26|24,25] close[26,32|28,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="div" name[1,4] content[5,26] startTag[0,5] endTag[26,32]
        childNodes[0]: Element[5,12] name="i" name[6,7] content[8,8] startTag[5,8] endTag[8,12]
        childNodes[1]: Element[12,19] name="b" name[13,14] content[15,15] startTag[12,15] endTag[15,19]
        childNodes[2]: Element[19,26] name="s" name[20,21] content[22,22] startTag[19,22] endTag[22,26]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><i></i><b></b><s></s></div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"s","do":"insert","args":["after","<u></u>",{"node":"parent childNodes"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,32] source="<div><i></i><b></b><s></s></div>"
Element[5,12] source="<i></i>"
Element[12,19] source="<b></b>"
Element[19,26] source="<s></s>" !insert: html syntax: the walk printed the Element after where the nodes would go already
```
