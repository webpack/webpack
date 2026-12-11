## tokenizes: tokens

```
warning[2,5]:disallowed-processing-instruction-target comment[0,15|1,14|0,1]< end=15
```

## parses: tree

```
Document[0,15]
  childNodes[0]: Comment[0,15] value="?xml version?"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,5]:disallowed-processing-instruction-target warning[15,15]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?xml version?>
```
