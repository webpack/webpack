## tokenizes: tokens

```
open[0,7|1,6] text[7,19] close[19,27|21,26] open[27,34|28,33] text[34,47] close[47,55|49,54] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,27] name="style" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes: Text[7,19] value="a{content:\"x"
      childNodes[1]: Element[27,55] name="style" name[28,33] content[34,47] startTag[27,34] endTag[47,55]
        childNodes: Text[34,47] value="b{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{content:"x</style><style>b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{content:"x"}b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{content:"x"}b{color:#00f}</style>
```
