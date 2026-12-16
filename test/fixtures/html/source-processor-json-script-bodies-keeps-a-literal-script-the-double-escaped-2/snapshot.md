## tokenizes: tokens

```
attr[8,12|13,32] open[0,33|1,7] text[33,69] close[69,78|71,77] end=78
```

## parses: tree

```
Document[0,78]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,78] name="script" name[1,7] content[33,69] startTag[0,33] endTag[69,78]
        attributes: Attribute[8,32] name="type" value="application/ld+json" name[8,12] value[13,32]
        childNodes: Text[33,69] value="{\"a\":\"<!--<script>\",\"b\":\"</script>\"}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,33]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/ld+json">{"a":"<!--<script>","b":"</script>"}</script>
```

## prints {"mode":"minify"}: code

```
<script type=application/ld+json>{"a":"<!--<script>","b":"</script>"}</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<script type=application/ld+json>{"a":"<!--<script>","b":"</script>"}</script>
```

## prints {"mode":"copy"}: code

```
<script type=application/ld+json>{"a":"<!--<script>","b":"</script>"}</script>
```
