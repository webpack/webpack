## tokenizes: tokens

```
warning[11,12]:incorrectly-closed-comment comment[0,12|4,8|0,4]<!-- end=12
```

## parses: tree

```
Document[0,12]
  childNodes[0]: Comment[0,12] value=" ok "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[11,12]:incorrectly-closed-comment warning[12,12]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- ok --!>
```
