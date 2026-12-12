## tokenizes: tokens

```
text[0,1] warning[1,3]:incorrectly-opened-comment comment[1,4|3,4|1,3]<! end=4
```

## parses: tree

```
Document[0,4]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Comment[1,4] value="x"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,3]:incorrectly-opened-comment
```

## prints {"mode":"beautify"}: code

```
a<!x>
```

## prints {"mode":"minify"}: code

```
a
```

## prints {"mode":"copy"}: code

```
a<!x
```
