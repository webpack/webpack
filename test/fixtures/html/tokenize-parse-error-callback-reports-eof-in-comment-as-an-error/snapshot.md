## tokenizes: tokens

```
error[13,13]:eof-in-comment comment[0,13|4,13|0,4]<!-- end=13
```

## parses: tree

```
Document[0,13]
  childNodes[0]: Comment[0,13] value=" unclosed"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[13,13]:eof-in-comment warning[13,13]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- unclosed-->
```

## prints {"mode":"copy"}: code

```
<!-- unclosed
```
