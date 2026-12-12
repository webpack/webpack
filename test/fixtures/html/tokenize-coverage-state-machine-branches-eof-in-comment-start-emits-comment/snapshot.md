## tokenizes: tokens

```
text[0,1] error[5,5]:eof-in-comment comment[1,5|5,5|1,5]<!-- end=5
```

## parses: tree

```
Document[0,5]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Comment[1,5]
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars error[5,5]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
a<!---->
```

## prints {"mode":"minify"}: code

```
a
```

## prints {"mode":"copy"}: code

```
a<!--
```
