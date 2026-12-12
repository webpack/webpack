## tokenizes: tokens

```
warning[2,5]:disallowed-processing-instruction-target comment[0,13|1,13|0,1]< end=13
```

## parses: tree

```
Document[0,13]
  childNodes[0]: Comment[0,13] value="?xml version"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,5]:disallowed-processing-instruction-target warning[13,13]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?xml version>
```

## prints {"mode":"copy"}: code

```
<?xml version
```
