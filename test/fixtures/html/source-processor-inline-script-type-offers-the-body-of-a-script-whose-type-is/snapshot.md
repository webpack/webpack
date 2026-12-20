## tokenizes: tokens

```
attr[8,12|14,33|13,14|33,34]" open[0,35|1,7] text[35,44] close[44,53|46,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,53] name="script" name[1,7] content[35,44] startTag[0,35] endTag[44,53]
        attributes: Attribute[8,34] name="type" value="text/javascript" name[8,12] value[14,33]
        childNodes: Text[35,44] value="var a = 1"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text&#47;javascript">var a = 1</script>
```

## prints {"mode":"minify"}: code

```
<script type=text/javascript>var a = 1</script>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<script>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/script":"rendered"}}}: code

```
<script type=text/javascript>rendered</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script type=text/javascript>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/script:"var a = 1"
```
