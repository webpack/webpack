## tokenizes: tokens

```
comment[0,38|4,35|0,4]<!-- end=38
```

## parses: tree

```
Document[0,38]
  childNodes[0]: Comment[0,38] value="[if IE]><p>ie only</p><![endif]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[38,38]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!--[if IE]><p>ie only</p><![endif]-->
```
