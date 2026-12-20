## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] text[11,12] close[12,19|14,18] close[19,25|21,24] open[25,28|26,27] text[28,29] close[29,33|31,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,25] name="div" name[1,4] content[5,19] startTag[0,5] endTag[19,25]
        childNodes: Element[5,19] name="span" name[6,10] content[11,12] startTag[5,11] endTag[12,19]
          childNodes: Text[11,12] value="a"
      childNodes[1]: Element[25,33] name="p" name[26,27] content[28,29] startTag[25,28] endTag[29,33]
        childNodes: Text[28,29] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><span>a</span></div><p>b</p>
```

## prints {"mode":"minify"}: code

```
<div><span>a</span></div><p>b
```

## prints {"visit":{"types":["Element"],"fields":["name"],"exit":false,"at":[{"type":"Element","name":"div","do":"skipChildren"}]}}: visits

```
Element[0,0] name="html"
Element[0,0] name="head"
Element[0,0] name="body"
Element[0,25] name="div" !skipChildren
Element[25,33] name="p"
```
