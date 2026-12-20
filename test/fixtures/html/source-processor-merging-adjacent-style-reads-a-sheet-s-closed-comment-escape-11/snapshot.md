## tokenizes: tokens

```
open[0,7|1,6] text[7,11] close[11,19|13,18] open[19,26|20,25] text[26,29] close[29,37|31,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,19] name="style" name[1,6] content[7,11] startTag[0,7] endTag[11,19]
        childNodes: Text[7,11] value="a{}}"
      childNodes[1]: Element[19,37] name="style" name[20,25] content[26,29] startTag[19,26] endTag[29,37]
        childNodes: Text[26,29] value="c{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{}}</style><style>c{}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{}}{}c{}</style>
```
