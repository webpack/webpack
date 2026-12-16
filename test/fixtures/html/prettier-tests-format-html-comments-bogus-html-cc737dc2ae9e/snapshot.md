## tokenizes: tokens

```
warning[2,3]:invalid-first-character-of-processing-instruction-target comment[0,11|1,10|0,1]< text[11,12] warning[12,14]:incorrectly-opened-comment comment[12,24|14,23|12,14]<! text[24,25] end=25
```

## parses: tree

```
Document[0,25]
  childNodes[0]: Comment[0,11] value="? hello ?"
  childNodes[1]: Comment[12,24] value="- world -"
  childNodes[2]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,3]:invalid-first-character-of-processing-instruction-target warning[12,14]:incorrectly-opened-comment warning[25,25]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<? hello ?>
<!- world ->

```

## prints {"mode":"minify"}: code

```
<? hello ?>
```

## prints {"mode":"copy"}: code

```
<? hello ?>
<!- world ->

```
