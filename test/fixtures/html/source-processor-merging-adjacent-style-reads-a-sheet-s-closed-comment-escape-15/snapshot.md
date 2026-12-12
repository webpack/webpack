## tokenizes: tokens

```
open[0,7|1,6] text[7,32] close[32,40|34,39] open[40,47|41,46] text[47,60] close[60,68|62,67] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,40] name="style" name[1,6] content[7,32] startTag[0,7] endTag[32,40]
        childNodes: Text[7,32] value="a{b:url(x(.png);color:red"
      childNodes[1]: Element[40,68] name="style" name[41,46] content[47,60] startTag[40,47] endTag[60,68]
        childNodes: Text[47,60] value="c{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{b:url(x(.png);color:red</style><style>c{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{b:url(x(.png);color:red}c{color:#00f}</style>
```
