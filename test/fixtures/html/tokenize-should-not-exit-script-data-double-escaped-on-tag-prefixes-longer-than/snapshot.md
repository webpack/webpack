## tokenizes: tokens

```
open[0,8|1,7] text[8,44] close[44,53|46,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,53] name="script" name[1,7] content[8,44] startTag[0,8] endTag[44,53]
        childNodes: Text[8,44] value="<!--<script>x</scripts>y</script>-->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!--<script>x</scripts>y</script>--></script>
```
