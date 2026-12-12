## tokenizes: tokens

```
attr[8,12|14,29|13,14|29,30]" open[0,31|1,7] text[31,40] close[40,49|42,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,49] name="script" name[1,7] content[31,40] startTag[0,31] endTag[40,49]
        attributes: Attribute[8,30] name="type" value="text/javascript" name[8,12] value[14,29]
        childNodes: Text[31,40] value="var a = 1"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text/javascript">var a = 1</script>
```

## prints {"mode":"minify"}: code

```
<script type=text/javascript>var a = 1</script>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<script>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<script type=text/javascript>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script type=text/javascript>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/script:"var a = 1"
```
