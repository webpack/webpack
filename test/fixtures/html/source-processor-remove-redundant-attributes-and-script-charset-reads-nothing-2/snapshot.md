## tokenizes: tokens

```
error[25,25]:eof-in-comment comment[0,25|4,25|0,4]<!-- end=25
```

## parses: tree

```
Document[0,25]
  childNodes[0]: Comment[0,25] value=" <meta charset=utf-8>"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[25,25]:eof-in-comment warning[25,25]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- <meta charset=utf-8>-->
```

## prints {"mode":"copy"}: code

```
<!-- <meta charset=utf-8>
```

## parses {"entry":"declaresUtf8"}: answer

```
false
```
