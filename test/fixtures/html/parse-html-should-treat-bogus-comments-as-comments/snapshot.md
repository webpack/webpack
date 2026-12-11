## tokenizes: tokens

```
warning[2,3]:invalid-first-character-of-processing-instruction-target comment[0,17|1,16|0,1]< end=17
```

## parses: tree

```
Document[0,17]
  childNodes[0]: Comment[0,17] value="?1bogus comment"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,3]:invalid-first-character-of-processing-instruction-target warning[17,17]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<?1bogus comment>
```
