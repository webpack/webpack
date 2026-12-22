## tokenizes: tokens

```
open[0,3|1,2] text[3,6] close[6,10|8,9] open[10,13|11,12] text[13,16] close[16,20|18,19] text[20,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,10] name="p" name[1,2] content[3,6] startTag[0,3] endTag[6,10]
        childNodes: Text[3,6] value="one"
      childNodes[1]: Element[10,20] name="p" name[11,12] content[13,16] startTag[10,13] endTag[16,20]
        childNodes: Text[13,16] value="two"
      childNodes[2]: Text[20,21] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>one</p><p>two</p>

```

## prints {"mode":"minify"}: code

```
<p>one<p>two</p>

```

## prints {"visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"stop"}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,10] source="<p>one</p>" !stop
```
