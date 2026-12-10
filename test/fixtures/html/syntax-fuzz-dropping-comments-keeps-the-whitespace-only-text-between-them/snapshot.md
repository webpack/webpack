## tokenizes: tokens

```
text[0,1] warning[1,3]:incorrectly-opened-comment comment[1,4|3,3|1,3]<! text[4,5] warning[5,7]:incorrectly-opened-comment comment[5,8|7,7|5,7]<! text[8,9] end=9
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Comment[1,4]
      childNodes[2]: Text[4,5] value=" "
      childNodes[3]: Comment[5,8]
      childNodes[4]: Text[8,9] value="0"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,3]:incorrectly-opened-comment warning[5,7]:incorrectly-opened-comment
```

## prints {"mode":"beautify"}: code

```
a<!> <!>0
```

## prints {"mode":"minify"}: code

```
a 0
```

## prints {"mode":"minify","collapseWhitespace":"all","removeEmptyElements":true}: code

```
a 0
```
