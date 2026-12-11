## tokenizes: tokens

```
error[7,7]:eof-in-comment comment[0,7|4,7|0,4]<!-- end=7
```

## parses: tree

```
Document[0,7]
  childNodes[0]: Comment[0,7] value=" ->"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[7,7]:eof-in-comment warning[7,7]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- ->-->
```

## prints {"mode":"copy"}: code

```
<!-- ->
```
