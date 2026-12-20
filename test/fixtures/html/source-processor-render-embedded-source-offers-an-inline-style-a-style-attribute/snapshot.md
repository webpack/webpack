## tokenizes: tokens

```
attr[3,8|10,21|9,10|21,22]" open[0,23|1,2] text[23,24] close[24,28|26,27] open[28,35|29,34] text[35,53] close[53,61|55,60] open[61,69|62,68] text[69,78] close[78,87|80,86] end=87
```

## parses: tree

```
Document[0,87]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,28] name="p" name[1,2] content[23,24] startTag[0,23] endTag[24,28]
        attributes: Attribute[3,22] name="style" value="color : red" name[3,8] value[10,21]
        childNodes: Text[23,24] value="x"
      childNodes[1]: Element[28,61] name="style" name[29,34] content[35,53] startTag[28,35] endTag[53,61]
        childNodes: Text[35,53] value=".a { color : red }"
      childNodes[2]: Element[61,87] name="script" name[62,68] content[69,78] startTag[61,69] endTag[78,87]
        childNodes: Text[69,78] value="var a = 1"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="color : red"
  >x</p
><style>.a { color : red }</style><script>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color : red" css/embedded-stylesheet:".a { color : red }" javascript/script:"var a = 1"
```

## prints {"mode":"minify"}: code

```
<p style="color : red">x</p><style>.a { color : red }</style><script>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<p style="color : red">x</p><style>.a { color : red }</style><script>var a = 1</script>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style="color : red">x</p><style>.a { color : red }</style><script>var a = 1</script>
```

## prints {"mode":"copy"}: code

```
<p style="color : red">x</p><style>.a { color : red }</style><script>var a = 1</script>
```
