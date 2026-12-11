## tokenizes: tokens

```
open[0,8|1,7] warning[22,23]:unexpected-null-character text[8,32] close[32,41|34,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,41] name="script" name[1,7] content[8,32] startTag[0,8] endTag[32,41]
        childNodes: Text[8,32] value="<!--<script>--�</script>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[22,23]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<script><!--<script>--�</script></script>
```

## prints {"mode":"copy"}: code

```
"<script><!--<script>--\u0000</script></script>"
```
