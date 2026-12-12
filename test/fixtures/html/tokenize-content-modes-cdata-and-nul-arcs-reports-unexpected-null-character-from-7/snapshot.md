## tokenizes: tokens

```
open[0,8|1,7] warning[12,13]:unexpected-null-character text[8,13] close[13,22|15,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,22] name="script" name[1,7] content[8,13] startTag[0,8] endTag[13,22]
        childNodes: Text[8,13] value="<!--�"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[12,13]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<script><!--�</script>
```

## prints {"mode":"copy"}: code

```
"<script><!--\u0000</script>"
```
