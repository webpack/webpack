## tokenizes: tokens

```
warning[4,5]:unexpected-null-character comment[0,7|1,6|0,1]< end=7
```

## parses: tree

```
Document[0,7]
  childNodes[0]: ProcessingInstruction[0,7] name="t" value="�"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[4,5]:unexpected-null-character warning[7,7]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<?t \u0000?>"
```
