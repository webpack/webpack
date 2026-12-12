## tokenizes: tokens

```
text[0,1] error[7,7]:eof-in-comment comment[1,7|5,7|1,5]<!-- end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Comment[1,7] value=" x"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars error[7,7]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
a<!-- x-->
```

## prints {"mode":"minify"}: code

```
a
```

## prints {"mode":"copy"}: code

```
a<!-- x
```
