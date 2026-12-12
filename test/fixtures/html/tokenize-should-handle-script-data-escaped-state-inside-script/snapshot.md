## tokenizes: tokens

```
open[0,8|1,7] text[8,25] close[25,34|27,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,34] name="script" name[1,7] content[8,25] startTag[0,8] endTag[25,34]
        childNodes: Text[8,25] value="<!--- comment -->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!--- comment --></script>
```
