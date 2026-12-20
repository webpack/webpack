## tokenizes: tokens

```
warning[2,3]:invalid-first-character-of-processing-instruction-target comment[0,9|1,8|0,1]< end=9
```

## parses: tree

```
Document[0,9]
  childNodes[0]: Comment[0,9] value="?-foo--"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,3]:invalid-first-character-of-processing-instruction-target warning[9,9]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?-foo-->
```
