## tokenizes: tokens

```
text[0,1] open[1,8|2,7] close[8,16|10,15] text[16,19] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="="
      childNodes[1]: Element[1,16] name="style" name[2,7] content[8,8] startTag[1,8] endTag[8,16]
      childNodes[2]: Text[16,19] value="-->"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
=<style></style>-->
```
