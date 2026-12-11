## tokenizes: tokens

```
warning[15,16]:nested-comment comment[0,25|4,22|0,4]<!-- end=25
```

## parses: tree

```
Document[0,25]
  childNodes[0]: Comment[0,25] value=" outer <!-- inner "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[15,16]:nested-comment warning[25,25]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- outer <!-- inner -->
```
