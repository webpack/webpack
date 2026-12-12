## tokenizes: tokens

```
open[0,10|1,9] text[10,11] close[11,22|13,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="textarea" name[1,9] content[10,11] startTag[0,10] endTag[11,22]
        childNodes: Text[10,11] value="y"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<textarea>y</textarea>
```
