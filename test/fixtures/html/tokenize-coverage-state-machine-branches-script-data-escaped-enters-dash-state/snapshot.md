## tokenizes: tokens

```
open[0,8|1,7] text[8,18] close[18,27|20,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,27] name="script" name[1,7] content[8,18] startTag[0,8] endTag[18,27]
        childNodes: Text[8,18] value="<!--a-b-->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!--a-b--></script>
```
