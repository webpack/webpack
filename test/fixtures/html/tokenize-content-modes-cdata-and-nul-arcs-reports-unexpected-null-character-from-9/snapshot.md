## tokenizes: tokens

```
open[0,8|1,7] warning[21,22]:unexpected-null-character text[8,31] close[31,40|33,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,40] name="script" name[1,7] content[8,31] startTag[0,8] endTag[31,40]
        childNodes: Text[8,31] value="<!--<script>-�</script>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[21,22]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<script><!--<script>-�</script></script>
```

## prints {"mode":"copy"}: code

```
"<script><!--<script>-\u0000</script></script>"
```
