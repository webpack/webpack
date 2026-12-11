## tokenizes: tokens

```
open[0,10|1,9] text[10,13] close[13,24|15,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="textarea" name[1,9] content[10,13] startTag[0,10] endTag[13,24]
        childNodes: Text[10,13] value="\nx"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<textarea>

x</textarea>
```
