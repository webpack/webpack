## tokenizes: tokens

```
open[0,7|1,6] text[7,17] close[17,25|19,24] open[25,32|26,31] text[32,35] close[35,43|37,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,25] name="style" name[1,6] content[7,17] startTag[0,7] endTag[17,25]
        childNodes: Text[7,17] value="a{}/* x */"
      childNodes[1]: Element[25,43] name="style" name[26,31] content[32,35] startTag[25,32] endTag[35,43]
        childNodes: Text[32,35] value="b{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{}/* x */</style><style>b{}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{}/* x */b{}</style>
```
