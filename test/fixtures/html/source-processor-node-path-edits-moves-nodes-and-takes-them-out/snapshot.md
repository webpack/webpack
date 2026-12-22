## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] text[8,9] close[9,13|11,12] open[13,16|14,15] text[16,17] close[17,21|19,20] close[21,27|23,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="div" name[1,4] content[5,21] startTag[0,5] endTag[21,27]
        childNodes[0]: Element[5,13] name="p" name[6,7] content[8,9] startTag[5,8] endTag[9,13]
          childNodes: Text[8,9] value="a"
        childNodes[1]: Element[13,21] name="p" name[14,15] content[16,17] startTag[13,16] endTag[17,21]
          childNodes: Text[16,17] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><p>a</p><p>b</p></div>
```

## prints {"mode":"minify"}: code

```
<div><p>a<p>b</div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"div","do":"insert","args":["before",{"node":"childNodes:1"},{"node":"childNodes"}]}]}}: code

```
<div><p>b</p><p>a</p></div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"div","do":"insert","args":["before",{"node":"childNodes:1"},{"node":"childNodes"}]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,27] !insert
Element[13,21]
Element[5,13]
```
