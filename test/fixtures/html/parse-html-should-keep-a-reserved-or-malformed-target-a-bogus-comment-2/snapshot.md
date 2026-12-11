## tokenizes: tokens

```
warning[2,16]:disallowed-processing-instruction-target comment[0,23|1,22|0,1]< end=23
```

## parses: tree

```
Document[0,23]
  childNodes[0]: Comment[0,23] value="?XML-stylesheet href?"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,16]:disallowed-processing-instruction-target warning[23,23]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?XML-stylesheet href?>
```
