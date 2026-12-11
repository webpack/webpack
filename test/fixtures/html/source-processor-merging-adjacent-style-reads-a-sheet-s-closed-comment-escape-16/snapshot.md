## tokenizes: tokens

```
open[0,7|1,6] text[7,25] close[25,33|27,32] open[33,40|34,39] text[40,53] close[53,61|55,60] end=61
```

## parses: tree

```
Document[0,61]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,33] name="style" name[1,6] content[7,25] startTag[0,7] endTag[25,33]
        childNodes: Text[7,25] value="a{background:url(x"
      childNodes[1]: Element[33,61] name="style" name[34,39] content[40,53] startTag[33,40] endTag[53,61]
        childNodes: Text[40,53] value="c{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{background:url(x</style><style>c{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{background:url(x)}c{color:#00f}</style>
```
