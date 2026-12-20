## tokenizes: tokens

```
warning[0,2]:incorrectly-opened-comment comment[0,2|2,2|0,2]<! end=2
```

## parses: tree

```
Document[0,2]
  childNodes[0]: Comment[0,2]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,2]:incorrectly-opened-comment warning[2,2]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!>
```

## prints {"mode":"copy"}: code

```
<!
```
