## tokenizes: tokens

```
comment[0,9|1,8|0,1]< end=9
```

## parses: tree

```
Document[0,0]
  childNodes[0]: ProcessingInstruction[0,9] name="t" value="a?b"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[9,9]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?t a?b?>
```
