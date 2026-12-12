## tokenizes: tokens

```
open[0,8|1,7] warning[14,15]:unexpected-null-character text[8,15] close[15,24|17,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,24] name="script" name[1,7] content[8,15] startTag[0,8] endTag[15,24]
        childNodes: Text[8,15] value="<!--x-�"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[14,15]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<script><!--x-�</script>
```

## prints {"mode":"copy"}: code

```
"<script><!--x-\u0000</script>"
```
