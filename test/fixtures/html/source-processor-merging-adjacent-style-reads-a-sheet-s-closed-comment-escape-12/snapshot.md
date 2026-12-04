## tokenizes: tokens

```
open[0,7|1,6] text[7,15] close[15,23|17,22] open[23,30|24,29] text[30,33] close[33,41|35,40] end=41
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,23] name="style" name[1,6] content[7,15] startTag[0,7] endTag[15,23]
        childNodes: Text[7,15] value="a{--x:f("
      childNodes[1]: Element[23,41] name="style" name[24,29] content[30,33] startTag[23,30] endTag[33,41]
        childNodes: Text[30,33] value="c{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>a{--x:f(</style><style>c{}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{--x:f(</style><style>c{}</style>
```
