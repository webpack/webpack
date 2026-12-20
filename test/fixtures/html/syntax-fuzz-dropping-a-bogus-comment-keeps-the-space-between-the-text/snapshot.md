## tokenizes: tokens

```
text[0,2] warning[2,4]:incorrectly-opened-comment comment[2,5|4,4|2,4]<! text[5,6] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,2] value="a\n"
      childNodes[1]: Comment[2,5]
      childNodes[2]: Text[5,6] value="0"
```

## parses: errors

```
warning[0,2]:expected-doctype-but-got-chars warning[2,4]:incorrectly-opened-comment
```

## prints {"mode":"beautify"}: code

```
a
<!>0
```

## prints {"mode":"minify"}: code

```
a
0
```

## prints {"mode":"minify","collapseWhitespace":"all","removeEmptyElements":true}: code

```
a 0
```
