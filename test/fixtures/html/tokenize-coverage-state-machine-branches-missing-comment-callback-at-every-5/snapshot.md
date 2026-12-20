## tokenizes: tokens

```
warning[0,2]:incorrectly-opened-comment comment[0,8|2,7|0,2]<! end=8
```

## parses: tree

```
Document[0,8]
  childNodes[0]: Comment[0,8] value="bogus"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,2]:incorrectly-opened-comment warning[8,8]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!bogus>
```
