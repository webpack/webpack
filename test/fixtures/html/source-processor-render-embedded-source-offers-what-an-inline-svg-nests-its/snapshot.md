## tokenizes: tokens

```
attr[5,12|14,21|13,14|21,22]" open[0,23|1,4] open[23,30|24,29] text[30,47] close[47,55|49,54] attr[61,66|68,78|67,68|78,79]" open[55,81|56,60|79,80]/ open[81,89|82,88] text[89,98] close[98,107|100,106] close[107,113|109,112] end=113
```

## parses: tree

```
Document[0,113]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,113] name="svg" svg name[1,4] content[23,107] startTag[0,23] endTag[107,113]
        attributes: Attribute[5,22] name="viewBox" value="0 0 2 2" name[5,12] value[14,21]
        childNodes[0]: Element[23,55] name="style" svg name[24,29] content[30,47] startTag[23,30] endTag[47,55]
          childNodes: Text[30,47] value=".s { fill : red }"
        childNodes[1]: Element[55,81] name="rect" svg selfClosing name[56,60] content[81,81] startTag[55,81]
          attributes: Attribute[61,79] name="style" value="fill : red" name[61,66] value[68,78]
        childNodes[2]: Element[81,107] name="script" svg name[82,88] content[89,98] startTag[81,89] endTag[98,107]
          childNodes: Text[89,98] value="var b = 2"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg viewBox="0 0 2 2"
  ><style>.s { fill : red }</style
  ><rect style="fill : red" /><script>var b = 2</script></svg
>
```

## prints {"mode":"minify"}: code

```
<svg viewBox="0 0 2 2"><style>.s { fill : red }</style><rect style="fill : red"/><script>var b = 2</script></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<svg viewBox="0 0 2 2"><style>.s { fill : red }</style><rect style="fill : red"/><script>var b = 2</script></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg viewBox="0 0 2 2"><style>.s { fill : red }</style><rect style="fill : red"/><script>var b = 2</script></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:".s { fill : red }" css/block-contents:"fill : red" javascript/script:"var b = 2" svg/foreign-element:"<svg viewBox=\"0 0 2 2\"><style>.s { fill : red }</style><rect style=\"fill : red\"/><script>var b = 2</script></svg>"
```

## prints {"mode":"copy"}: code

```
<svg viewBox="0 0 2 2"><style>.s { fill : red }</style><rect style="fill : red"/><script>var b = 2</script></svg>
```
