## tokenizes: tokens

```
attr[8,12|14,24|13,14|24,25]" open[0,26|1,7] text[26,36] close[36,45|38,44] end=45
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,45] name="script" name[1,7] content[26,36] startTag[0,26] endTag[36,45]
        attributes: Attribute[8,25] name="type" value="  MODULE  " name[8,12] value[14,24]
        childNodes: Text[26,36] value="import \"x\""
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<script type="  MODULE  ">import "x"</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<script type="  MODULE  ">import "x"</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script type="  MODULE  ">import "x"</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/module:"import \"x\""
```
