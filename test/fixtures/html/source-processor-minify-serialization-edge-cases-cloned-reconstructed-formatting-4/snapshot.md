## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] text[6,7] open[7,10|8,9] text[10,11] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="p" name[1,2] content[3,7] startTag[0,3]
        childNodes: Element[3,7] name="b" name[4,5] content[6,7] startTag[3,6]
          childNodes: Text[6,7] value="a"
      childNodes[1]: Element[7,11] name="p" name[8,9] content[10,11] startTag[7,10]
        childNodes: Element[0,0] name="b"
          childNodes: Text[10,11] value="b"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-end-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><b>a</b></p><p><b>b</b></p>
```

## prints {"mode":"minify"}: code

```
<p><b>a</b><p><b>b</b>
```

## prints {"mode":"copy"}: code

```
<p><b>a<p>b
```
