## tokenizes: tokens

```
open[0,7|1,6] text[7,20] close[20,28|22,27] open[28,35|29,34] text[35,48] close[48,56|50,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,28] name="style" name[1,6] content[7,20] startTag[0,7] endTag[20,28]
        childNodes: Text[7,20] value="a{color:red}b"
      childNodes[1]: Element[28,56] name="style" name[29,34] content[35,48] startTag[28,35] endTag[48,56]
        childNodes: Text[35,48] value="c{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{color:red}b</style><style>c{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{color:red}c{color:#00f}</style>
```
