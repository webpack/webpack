## tokenizes: tokens

```
open[0,7|1,6] text[7,13] close[13,21|15,20] open[21,28|22,27] text[28,31] close[31,39|33,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,21] name="style" name[1,6] content[7,13] startTag[0,7] endTag[13,21]
        childNodes: Text[7,13] value="b{c:\"d"
      childNodes[1]: Element[21,39] name="style" name[22,27] content[28,31] startTag[21,28] endTag[31,39]
        childNodes: Text[28,31] value="a{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>b{c:"d</style><style>a{}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>b{c:"d"}a{}</style>
```
