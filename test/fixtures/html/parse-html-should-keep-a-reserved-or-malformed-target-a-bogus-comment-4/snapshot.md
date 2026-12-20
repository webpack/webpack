## tokenizes: tokens

```
warning[3,4]:invalid-processing-instruction-target comment[0,7|1,6|0,1]< end=7
```

## parses: tree

```
Document[0,7]
  childNodes[0]: Comment[0,7] value="?t$x?"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[3,4]:invalid-processing-instruction-target warning[7,7]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?t$x?>
```
