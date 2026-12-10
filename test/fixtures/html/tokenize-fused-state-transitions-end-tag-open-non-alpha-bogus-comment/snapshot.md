## tokenizes: tokens

```
warning[2,3]:invalid-first-character-of-tag-name comment[0,5|2,4|0,2]</ end=5
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,5] value=" x"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,3]:invalid-first-character-of-tag-name warning[5,5]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
</ x>
```
