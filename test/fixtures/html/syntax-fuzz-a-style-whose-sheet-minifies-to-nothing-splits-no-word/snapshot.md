## tokenizes: tokens

```
text[0,1] open[1,8|2,7] text[8,11] close[11,19|13,18] text[19,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="="
      childNodes[1]: Element[1,19] name="style" name[2,7] content[8,11] startTag[1,8] endTag[11,19]
        childNodes: Text[8,11] value="<p>"
      childNodes[2]: Text[19,22] value="-->"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
=<style><p></style>-->
```
