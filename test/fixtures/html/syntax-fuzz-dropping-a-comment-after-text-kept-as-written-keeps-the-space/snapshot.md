## tokenizes: tokens

```
text[0,6] warning[6,8]:incorrectly-opened-comment comment[6,9|8,8|6,8]<! text[9,11] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,6] value="a<a"
      childNodes[1]: Comment[6,9]
      childNodes[2]: Text[9,11] value=" 0"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-chars warning[6,8]:incorrectly-opened-comment
```

## prints {"mode":"beautify"}: code

```
a&lt;a<!> 0
```

## prints {"mode":"minify"}: code

```
a&lt;a 0
```

## prints {"mode":"minify","collapseWhitespace":"all","removeEmptyElements":true}: code

```
a&lt;a 0
```
