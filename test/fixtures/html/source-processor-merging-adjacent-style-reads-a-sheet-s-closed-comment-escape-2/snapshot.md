## tokenizes: tokens

```
open[0,7|1,6] text[7,14] close[14,22|16,21] open[22,29|23,28] text[29,32] close[32,40|34,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,22] name="style" name[1,6] content[7,14] startTag[0,7] endTag[14,22]
        childNodes: Text[7,14] value=".a\\{b{}"
      childNodes[1]: Element[22,40] name="style" name[23,28] content[29,32] startTag[22,29] endTag[32,40]
        childNodes: Text[29,32] value="b{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>.a\{b{}</style><style>b{}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>.a\{b{}b{}</style>
```
