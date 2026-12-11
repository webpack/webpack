## tokenizes: tokens

```
warning[8,9]:nested-comment comment[0,10|4,7|0,4]<!-- end=10
```

## parses: tree

```
Document[0,10]
  childNodes[0]: Comment[0,10] value="<!-"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[8,9]:nested-comment warning[10,10]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!--<!--->
```
