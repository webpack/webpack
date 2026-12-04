## tokenizes: tokens

```
comment[0,7|1,6|0,1]< end=7
```

## parses: tree

```
Document[0,0]
  childNodes[0]: ProcessingInstruction[0,7] name="x" value="y"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[7,7]:expected-doctype-but-got-eof
```

## prints {"mode":"minify"}: code

```
<?x y?>
```

## parses {"options":{"xml":false}}: tree

```
Document[0,0]
  childNodes[0]: ProcessingInstruction[0,7] name="x" value="y"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"xml":false}}: errors

```
warning[7,7]:expected-doctype-but-got-eof
```
