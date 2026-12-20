## tokenizes: tokens

```
text[0,1] warning[1,3]:incorrectly-opened-comment comment[1,3|3,3|1,3]<! end=3
```

## parses: tree

```
Document[0,3]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Comment[1,3]
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,3]:incorrectly-opened-comment
```

## prints {"mode":"beautify"}: code

```
a<!>
```

## prints {"mode":"minify"}: code

```
a
```

## prints {"mode":"copy"}: code

```
a<!
```
