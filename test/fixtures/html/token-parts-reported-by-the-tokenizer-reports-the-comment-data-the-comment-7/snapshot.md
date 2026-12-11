## tokenizes: tokens

```
warning[9,10]:nested-comment comment[0,13|4,10|0,4]<!-- end=13
```

## parses: tree

```
Document[0,13]
  childNodes[0]: Comment[0,13] value="a<!--b"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[9,10]:nested-comment warning[13,13]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!--a<!--b-->
```
