## tokenizes: tokens

```
error[8,8]:eof-in-comment comment[0,8|4,8|0,4]<!-- end=8
```

## parses: tree

```
Document[0,8]
  childNodes[0]: Comment[0,8] value=" eof"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[8,8]:eof-in-comment warning[8,8]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- eof-->
```

## prints {"mode":"copy"}: code

```
<!-- eof
```
