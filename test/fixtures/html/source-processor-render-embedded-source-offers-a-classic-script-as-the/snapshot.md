## tokenizes: tokens

```
open[0,8|1,7] text[8,17] close[17,26|19,25] end=26
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,26] name="script" name[1,7] content[8,17] startTag[0,8] endTag[17,26]
        childNodes: Text[8,17] value="var a = 1"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<script>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/script:"var a = 1"
```
