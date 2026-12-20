## tokenizes: tokens

```
warning[10,11]:incorrectly-closed-comment comment[0,11|4,7|0,4]<!-- end=11
```

## parses: tree

```
Document[0,11]
  childNodes[0]: Comment[0,11] value=" x "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[10,11]:incorrectly-closed-comment warning[11,11]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- x --!>
```
