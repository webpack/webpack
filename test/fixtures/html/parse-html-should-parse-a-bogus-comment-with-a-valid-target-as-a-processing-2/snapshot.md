## tokenizes: tokens

```
comment[0,12|1,11|0,1]< end=12
```

## parses: tree

```
Document[0,12]
  childNodes[0]: ProcessingInstruction[0,12] name="_t-1" value="data"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[12,12]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?_t-1 data>
```
