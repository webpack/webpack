## tokenizes: tokens

```
open[0,7|1,6] text[7,24] close[24,32|26,31] open[32,39|33,38] text[39,52] close[52,60|54,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,32] name="style" name[1,6] content[7,24] startTag[0,7] endTag[24,32]
        childNodes: Text[7,24] value="a{content:\"x\\\"y\"}"
      childNodes[1]: Element[32,60] name="style" name[33,38] content[39,52] startTag[32,39] endTag[52,60]
        childNodes: Text[39,52] value="b{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{content:"x\"y"}</style><style>b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{content:'x"y'}b{color:#00f}</style>
```
