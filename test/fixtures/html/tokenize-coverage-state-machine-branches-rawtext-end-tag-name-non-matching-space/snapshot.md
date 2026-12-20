## tokenizes: tokens

```
open[0,7|1,6] text[7,15] close[15,23|17,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,23] name="style" name[1,6] content[7,15] startTag[0,7] endTag[15,23]
        childNodes: Text[7,15] value="a</div >"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a</div ></style>
```
