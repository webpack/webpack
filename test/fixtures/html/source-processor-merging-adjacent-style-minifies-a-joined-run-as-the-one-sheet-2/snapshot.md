## tokenizes: tokens

```
open[0,7|1,6] text[7,21] close[21,29|23,28] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,29] name="style" name[1,6] content[7,21] startTag[0,7] endTag[21,29]
        childNodes: Text[7,21] value="a,b{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>a,b{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a,b{color:red}</style>
```
