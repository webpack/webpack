## tokenizes: tokens

```
open[0,7|1,6] text[7,14] close[14,22|16,21] open[22,29|23,28] text[29,42] close[42,50|44,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,22] name="style" name[1,6] content[7,14] startTag[0,7] endTag[14,22]
        childNodes: Text[7,14] value="a{b:\"x\\"
      childNodes[1]: Element[22,50] name="style" name[23,28] content[29,42] startTag[22,29] endTag[42,50]
        childNodes: Text[29,42] value="c{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{b:"x\</style><style>c{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{b:"x"}c{color:#00f}</style>
```
