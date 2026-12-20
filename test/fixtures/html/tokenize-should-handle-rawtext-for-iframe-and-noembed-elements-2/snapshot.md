## tokenizes: tokens

```
open[0,9|1,8] text[9,25] close[25,35|27,34] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="noembed" name[1,8] content[9,25] startTag[0,9] endTag[25,35]
        childNodes: Text[9,25] value="<b>not a tag</b>"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<noembed><b>not a tag</b></noembed>
```
