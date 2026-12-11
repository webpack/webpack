## tokenizes: tokens

```
open[0,7|1,6] text[7,10] close[10,18|12,17] open[18,25|19,24] text[25,38] close[38,46|40,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,18] name="style" name[1,6] content[7,10] startTag[0,7] endTag[10,18]
        childNodes: Text[7,10] value="a[x"
      childNodes[1]: Element[18,46] name="style" name[19,24] content[25,38] startTag[18,25] endTag[38,46]
        childNodes: Text[25,38] value="c{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a[x</style><style>c{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>c{color:#00f}</style>
```
