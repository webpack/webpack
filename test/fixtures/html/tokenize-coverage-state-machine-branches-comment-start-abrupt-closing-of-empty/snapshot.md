## tokenizes: tokens

```
text[0,1] warning[5,6]:abrupt-closing-of-empty-comment comment[1,6|5,5|1,5]<!-- text[6,7] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Comment[1,6]
      childNodes[2]: Text[6,7] value="b"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[5,6]:abrupt-closing-of-empty-comment
```

## prints {"mode":"beautify"}: code

```
a<!-->b
```

## prints {"mode":"minify"}: code

```
ab
```
