## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] text[8,9] close[9,13|11,12] open[13,19|14,18] text[19,20] close[20,27|22,26] close[27,33|29,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="div" name[1,4] content[5,27] startTag[0,5] endTag[27,33]
        childNodes[0]: Element[5,13] name="p" name[6,7] content[8,9] startTag[5,8] endTag[9,13]
          childNodes: Text[8,9] value="a"
        childNodes[1]: Element[13,27] name="span" name[14,18] content[19,20] startTag[13,19] endTag[20,27]
          childNodes: Text[19,20] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><p>a</p><span>b</span></div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"div","do":"insert","args":[{"Field":"childNodes"},"<hr>"]},{"type":"Element","name":"p","do":"insert","args":["after","<b>new</b>"]},{"type":"Element","name":"span","do":"replace","with":"<i>x</i>"}]}}: code

```
<div><p>a</p><b>new</b><i>x</i><hr /></div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"div","do":"insert","args":[{"Field":"childNodes"},"<hr>"]},{"type":"Element","name":"p","do":"insert","args":["after","<b>new</b>"]},{"type":"Element","name":"span","do":"replace","with":"<i>x</i>"}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,33] source="<div><p>a</p><span>b</span></div>" !insert
Element[5,13] source="<p>a</p>" !insert
Element[37,47] source="<b>new</b>"
Element[13,27] source="<span>b</span>" !replace
Element[47,55] source="<i>x</i>"
Element[33,37] source="<hr>"
```
