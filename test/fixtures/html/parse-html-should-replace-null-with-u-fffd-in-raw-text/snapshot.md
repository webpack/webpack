## tokenizes: tokens

```
open[0,8|1,7] warning[9,10]:unexpected-null-character text[8,11] close[11,20|13,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a�b"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[9,10]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<script>a�b</script>
```

## prints {"mode":"copy"}: code

```
"<script>a\u0000b</script>"
```
