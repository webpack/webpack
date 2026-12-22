## tokenizes: tokens

```
open[0,5|1,4] attr[8,9|10,11] open[5,12|6,7] text[12,13] close[13,17|15,16] open[17,20|18,19] text[20,21] close[21,25|23,24] close[25,31|27,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="div" name[1,4] content[5,25] startTag[0,5] endTag[25,31]
        childNodes[0]: Element[5,17] name="p" name[6,7] content[12,13] startTag[5,12] endTag[13,17]
          attributes: Attribute[8,11] name="a" value="1" name[8,9] value[10,11]
          childNodes: Text[12,13] value="a"
        childNodes[1]: Element[17,25] name="i" name[18,19] content[20,21] startTag[17,20] endTag[21,25]
          childNodes: Text[20,21] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><p a="1">a</p><i>b</i></div>
```

## prints {"mode":"minify"}: code

```
<div><p a=1>a</p><i>b</i></div>
```

## prints {"mode":"copy"}: code

```
<div><p a=1>a</p><i>b</i></div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"div","do":"insert","args":[{"Field":"attributes"},"t=1",{"node":"childNodes"}]}]}}: code

```
<div><p a="1" t="1">a</p><i>b</i></div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"div","do":"insert","args":[{"Field":"attributes"},"t=1",{"node":"childNodes"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,31] source="<div><p a=1>a</p><i>b</i></div>" !insert
Element[5,17] source="<p a=1 t=1>a</p>"
Element[17,25] source="<i>b</i>"
```
