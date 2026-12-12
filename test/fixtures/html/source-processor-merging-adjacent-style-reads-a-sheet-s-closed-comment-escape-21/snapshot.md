## tokenizes: tokens

```
open[0,7|1,6] text[7,9] close[9,17|11,16] open[17,24|18,23] text[24,37] close[37,45|39,44] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,17] name="style" name[1,6] content[7,9] startTag[0,7] endTag[9,17]
        childNodes: Text[7,9] value="a\\"
      childNodes[1]: Element[17,45] name="style" name[18,23] content[24,37] startTag[17,24] endTag[37,45]
        childNodes: Text[24,37] value="c{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a\</style><style>c{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>c{color:#00f}</style>
```
