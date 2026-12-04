## tokenizes: tokens

```
close[0,7|2,6] comment[7,15|11,12|7,11]<!-- open[15,18|16,17] open[18,29|19,28] text[29,30] end=30
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,18] name="p" name[16,17] content[18,18] startTag[15,18]
      childNodes[1]: Element[18,30] name="plaintext" name[19,28] content[29,30] startTag[18,29]
        childNodes: Text[29,30] value="a"
    childNodes[2]: Comment[7,15] value="c"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[15,18]:unexpected-start-tag-after-body warning[30,30]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
</body><!--c--><p><plaintext>a
```

## prints {"mode":"beautify"}: code

```
</body><!--c--><p><plaintext>a
```
