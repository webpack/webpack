## tokenizes: tokens

```
open[0,7|1,6] text[7,14] close[14,22|16,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,22] name="style" name[1,6] content[7,14] startTag[0,7] endTag[14,22]
        childNodes: Text[7,14] value="a</div>"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a</div></style>
```
