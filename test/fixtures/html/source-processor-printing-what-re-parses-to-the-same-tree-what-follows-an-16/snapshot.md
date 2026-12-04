## tokenizes: tokens

```
open[0,3|1,2] close[3,10|5,9] comment[10,16|11,15|10,11]< open[16,27|17,26] text[27,28] end=28
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="b" name[1,2] content[3,28] startTag[0,3]
        childNodes: Element[16,28] name="plaintext" name[17,26] content[27,28] startTag[16,27]
          childNodes: Text[27,28] value="a"
    childNodes[2]: ProcessingInstruction[10,16] name="pi"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,10]:expected-one-end-tag-but-got-another warning[16,27]:unexpected-start-tag-after-body warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<b></body><?pi?><plaintext>a
```

## prints {"mode":"beautify"}: code

```
<b></body><?pi?><plaintext>a
```
