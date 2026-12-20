## tokenizes: tokens

```
attr[7,11|13,23|12,13|23,24]" open[0,25|1,6] text[25,28] close[28,36|30,35] attr[44,48|50,63|49,50|63,64]" open[36,65|37,43] text[65,68] close[68,77|70,76] end=77
```

## parses: tree

```
Document[0,77]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,36] name="style" name[1,6] content[25,28] startTag[0,25] endTag[28,36]
        attributes: Attribute[7,24] name="type" value="text/plain" name[7,11] value[13,23]
        childNodes: Text[25,28] value="raw"
      childNodes[1]: Element[36,77] name="script" name[37,43] content[65,68] startTag[36,65] endTag[68,77]
        attributes: Attribute[44,64] name="type" value="text/template" name[44,48] value[50,63]
        childNodes: Text[65,68] value="raw"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style type="text/plain">raw</style><script type="text/template">raw</script>
```

## prints {"mode":"minify"}: code

```
<style type=text/plain>raw</style><script type=text/template>raw</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<style type=text/plain>raw</style><script type=text/template>raw</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<style type=text/plain>raw</style><script type=text/template>raw</script>
```
