## tokenizes: tokens

```
comment[0,24|1,23|0,1]< end=24
```

## parses: tree

```
Document[0,24]
  childNodes[0]: ProcessingInstruction[0,24] name="x" value="<meta charset=utf-8"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[24,24]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?x <meta charset=utf-8>
```

## parses {"entry":"declaresUtf8"}: answer

```
false
```
