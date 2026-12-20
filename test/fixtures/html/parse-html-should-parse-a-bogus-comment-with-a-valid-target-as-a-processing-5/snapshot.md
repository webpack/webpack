## tokenizes: tokens

```
comment[0,5|1,4|0,1]< end=5
```

## parses: tree

```
Document[0,5]
  childNodes[0]: ProcessingInstruction[0,5] name="t"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[5,5]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?t?>
```
