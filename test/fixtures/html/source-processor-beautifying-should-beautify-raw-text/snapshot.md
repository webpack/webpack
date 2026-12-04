## tokenizes: tokens

```
open[0,7|1,6] text[7,13] close[13,21|15,20] open[21,29|22,28] text[29,32] close[32,41|34,40] end=41
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,21] name="style" name[1,6] content[7,13] startTag[0,7] endTag[13,21]
        childNodes: Text[7,13] value="a{b:c}"
      childNodes[1]: Element[21,41] name="script" name[22,28] content[29,32] startTag[21,29] endTag[32,41]
        childNodes: Text[29,32] value="1<2"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>a{b:c}</style><script>1<2</script>
```

## prints {"mode":"beautify"}: code

```
<style>a{b:c}</style><script>1<2</script>
```
