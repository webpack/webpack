## tokenizes: tokens

```
warning[2,5]:disallowed-processing-instruction-target comment[0,6|1,6|0,1]< end=6
```

## parses: tree

```
Document[0,6]
  childNodes[0]: Comment[0,6] value="?xml "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,5]:disallowed-processing-instruction-target warning[6,6]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?xml >
```

## prints {"mode":"copy"}: code

```
<?xml 
```
