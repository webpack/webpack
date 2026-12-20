## tokenizes: tokens

```
open[0,8|1,7] text[8,23] close[23,32|25,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,32] name="script" name[1,7] content[8,23] startTag[0,8] endTag[23,32]
        childNodes: Text[8,23] value="var   a   =   1"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>var   a   =   1</script>
```
