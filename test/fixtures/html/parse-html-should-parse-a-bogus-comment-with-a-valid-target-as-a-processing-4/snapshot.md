## tokenizes: tokens

```
comment[0,8|1,7|0,1]< end=8
```

## parses: tree

```
Document[0,8]
  childNodes[0]: ProcessingInstruction[0,8] name="t" value="? "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[8,8]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?t ? ?>
```
