## tokenizes: tokens

```
open[0,8|1,7] warning[11,12]:unexpected-null-character text[8,12] close[12,21|14,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,21] name="script" name[1,7] content[8,12] startTag[0,8] endTag[12,21]
        childNodes: Text[8,12] value="<!-�"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[11,12]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<script><!-�</script>
```

## prints {"mode":"copy"}: code

```
"<script><!-\u0000</script>"
```
