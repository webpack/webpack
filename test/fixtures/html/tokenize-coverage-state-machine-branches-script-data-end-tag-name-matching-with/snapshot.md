## tokenizes: tokens

```
open[0,8|1,7] text[8,9] attr[18,21|-1,-1] warning[9,22]:end-tag-with-attributes close[9,22|11,17] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,22] name="script" name[1,7] content[8,22] startTag[0,8]
        childNodes: Text[8,9] value="a"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[9,22]:end-tag-with-attributes
```

## prints {"mode":"beautify"}: code

```
<script>a</script>
```

## prints {"mode":"copy"}: code

```
<script>a</script foo>
```
