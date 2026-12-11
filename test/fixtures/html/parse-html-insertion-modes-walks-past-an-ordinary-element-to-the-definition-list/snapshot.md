## tokenizes: tokens

```
open[0,5|1,4] text[5,6] open[6,10|7,9] text[10,11] close[11,17|13,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="foo" name[1,4] content[5,11] startTag[0,5] endTag[11,17]
        childNodes[0]: Text[5,6] value="1"
        childNodes[1]: Element[6,17] name="dd" name[7,9] content[10,17] startTag[6,10]
          childNodes: Text[10,11] value="2"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[11,17]:unexpected-end-tag warning[17,17]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<foo>1<dd>2</dd></foo>
```

## prints {"mode":"copy"}: code

```
<foo>1<dd>2</foo>
```
