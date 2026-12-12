## tokenizes: tokens

```
open[0,7|1,6] text[7,28] close[28,36|30,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,36] name="style" name[1,6] content[7,28] startTag[0,7] endTag[28,36]
        childNodes: Text[7,28] value="a { color : #ff0000 }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a { color : #ff0000 }</style>
```
