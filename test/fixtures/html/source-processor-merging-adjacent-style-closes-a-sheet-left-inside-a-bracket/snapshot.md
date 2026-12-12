## tokenizes: tokens

```
open[0,7|1,6] text[7,18] close[18,26|20,25] open[26,33|27,32] text[33,46] close[46,54|48,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,26] name="style" name[1,6] content[7,18] startTag[0,7] endTag[18,26]
        childNodes: Text[7,18] value="a{color:red"
      childNodes[1]: Element[26,54] name="style" name[27,32] content[33,46] startTag[26,33] endTag[46,54]
        childNodes: Text[33,46] value="b{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{color:red</style><style>b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{color:red}b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{color:red}b{color:#00f}</style>
```
