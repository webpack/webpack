## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,19|16,18] open[19,23|20,22] open[23,27|24,26] text[27,28] close[28,33|30,32] open[33,37|34,36] text[37,38] close[38,43|40,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,43] name="ul" name[16,18] content[19,38] startTag[15,19] endTag[38,43]
        childNodes[0]: Element[19,33] name="li" name[20,22] content[23,33] startTag[19,23]
          childNodes: Element[23,33] name="dd" name[24,26] content[27,28] startTag[23,27] endTag[28,33]
            childNodes: Text[27,28] value="x"
        childNodes[1]: Element[33,38] name="li" name[34,36] content[37,38] startTag[33,37]
          childNodes: Text[37,38] value="y"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><ul><li><dd>x</dd></li><li>y</li></ul>
```

## prints {"mode":"minify"}: code

```
<!doctype html><ul><li><dd>x</dd><li>y</ul>
```

## prints {"mode":"copy"}: code

```
<!doctype html><ul><li><dd>x</dd><li>y</ul>
```
