## tokenizes: tokens

```
open[0,6|1,5] open[6,10|7,9] text[10,11] close[11,16|13,15] close[16,23|18,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="ruby" name[1,5] content[6,16] startTag[0,6] endTag[16,23]
        childNodes: Element[6,16] name="rt" name[7,9] content[10,11] startTag[6,10] endTag[11,16]
          childNodes: Text[10,11] value="a"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ruby><rt>a</rt></ruby>
```

## prints {"mode":"minify"}: code

```
<ruby><rt>a</ruby>
```
