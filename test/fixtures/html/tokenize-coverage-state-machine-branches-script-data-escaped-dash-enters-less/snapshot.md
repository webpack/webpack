## tokenizes: tokens

```
open[0,8|1,7] text[8,22] close[22,31|24,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,31] name="script" name[1,7] content[8,22] startTag[0,8] endTag[22,31]
        childNodes: Text[8,22] value="<!-- a -<b -->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!-- a -<b --></script>
```
