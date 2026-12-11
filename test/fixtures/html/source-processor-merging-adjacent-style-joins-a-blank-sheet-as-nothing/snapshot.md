## tokenizes: tokens

```
open[0,7|1,6] text[7,8] close[8,16|10,15] open[16,23|17,22] text[23,35] close[35,43|37,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,16] name="style" name[1,6] content[7,8] startTag[0,7] endTag[8,16]
        childNodes: Text[7,8] value=" "
      childNodes[1]: Element[16,43] name="style" name[17,22] content[23,35] startTag[16,23] endTag[35,43]
        childNodes: Text[23,35] value="b{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style> </style><style>b{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>b{color:red}</style>
```
