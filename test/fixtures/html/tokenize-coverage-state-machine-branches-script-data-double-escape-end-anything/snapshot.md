## tokenizes: tokens

```
open[0,8|1,7] text[8,38] close[38,47|40,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,47] name="script" name[1,7] content[8,38] startTag[0,8] endTag[38,47]
        childNodes: Text[8,38] value="<!-- <script>x</1y</script>-->"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script><!-- <script>x</1y</script>--></script>
```
