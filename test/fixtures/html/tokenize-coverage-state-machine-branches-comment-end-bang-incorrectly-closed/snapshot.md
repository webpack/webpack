## tokenizes: tokens

```
text[0,1] warning[11,12]:incorrectly-closed-comment comment[1,12|5,8|1,5]<!-- text[12,13] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Comment[1,12] value=" x "
      childNodes[2]: Text[12,13] value="b"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[11,12]:incorrectly-closed-comment
```

## prints {"mode":"beautify"}: code

```
a<!-- x --!>b
```

## prints {"mode":"minify"}: code

```
ab
```
