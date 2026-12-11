## tokenizes: tokens

```
open[0,8|1,7] warning[20,21]:unexpected-null-character text[8,30] close[30,39|32,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,39] name="script" name[1,7] content[8,30] startTag[0,8] endTag[30,39]
        childNodes: Text[8,30] value="<!--<script>�</script>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[20,21]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<script><!--<script>�</script></script>
```

## prints {"mode":"copy"}: code

```
"<script><!--<script>\u0000</script></script>"
```
