## tokenizes: tokens

```
error[23,23]:eof-in-processing-instruction comment[0,23|1,23|0,1]< end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[23,23]:eof-in-processing-instruction warning[23,23]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
<?x <meta charset=utf-8
```

## parses {"entry":"declaresUtf8"}: answer

```
false
```
