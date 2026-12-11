## tokenizes: tokens

```
comment[0,8|1,7|0,1]< comment[8,13|9,12|8,9]< end=13
```

## parses: tree

```
Document[0,13]
  childNodes[0]: ProcessingInstruction[0,8] name="xmls"
  childNodes[1]: ProcessingInstruction[8,13] name="xm"
  childNodes[2]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[13,13]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?xmls?><?xm>
```
