## tokenizes: tokens

```
open[0,10|1,9] text[10,26] close[26,37|28,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="textarea" name[1,9] content[10,26] startTag[0,10] endTag[26,37]
        childNodes: Text[10,26] value="<p>not a tag</p>"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<textarea><p>not a tag</p></textarea>
```
