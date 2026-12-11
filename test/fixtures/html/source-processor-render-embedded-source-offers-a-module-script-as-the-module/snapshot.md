## tokenizes: tokens

```
attr[8,12|14,20|13,14|20,21]" open[0,22|1,7] text[22,31] close[31,40|33,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,40] name="script" name[1,7] content[22,31] startTag[0,22] endTag[31,40]
        attributes: Attribute[8,21] name="type" value="module" name[8,12] value[14,20]
        childNodes: Text[22,31] value="var a = 1"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="module">var a = 1</script>
```

## prints {"mode":"minify"}: code

```
<script type=module>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<script type=module>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script type=module>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/module:"var a = 1"
```
