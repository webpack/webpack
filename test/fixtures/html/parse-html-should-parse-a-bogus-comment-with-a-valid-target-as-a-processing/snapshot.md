## tokenizes: tokens

```
comment[0,15|1,14|0,1]< end=15
```

## parses: tree

```
Document[0,15]
  childNodes[0]: ProcessingInstruction[0,15] name="target" value="data"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[15,15]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?target data?>
```
