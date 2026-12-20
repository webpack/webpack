## tokenizes: tokens

```
attr[3,7|9,16|8,9|16,17]" open[0,18|1,2] text[18,19] close[19,23|21,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="a" name[1,2] content[18,19] startTag[0,18] endTag[19,23]
        attributes: Attribute[3,17] name="href" value="a&b" name[3,7] value[9,16]
        childNodes: Text[18,19] value="x"
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="a&amp;b">x</a>
```

## prints {"mode":"minify"}: code

```
<a href=a&b>x</a>
```
