## tokenizes: tokens

```
warning[2,3]:invalid-first-character-of-processing-instruction-target warning[2,3]:unexpected-null-character comment[0,4|1,3|0,1]< end=4
```

## parses: tree

```
Document[0,4]
  childNodes[0]: Comment[0,4] value="?�"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,3]:invalid-first-character-of-processing-instruction-target warning[2,3]:unexpected-null-character warning[4,4]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<?\u0000>"
```
