## tokenizes: tokens

```
text[0,1] warning[1,3]:incorrectly-opened-comment comment[1,7|3,6|1,3]<! text[7,8] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Comment[1,7] value="foo"
      childNodes[2]: Text[7,8] value="b"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,3]:incorrectly-opened-comment
```

## prints {"mode":"beautify"}: code

```
a<!foo>b
```

## prints {"mode":"minify"}: code

```
ab
```
