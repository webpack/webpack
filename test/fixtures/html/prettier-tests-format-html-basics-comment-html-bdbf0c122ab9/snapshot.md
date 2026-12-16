## tokenizes: tokens

```
comment[0,18|4,15|0,4]<!-- text[18,19] end=19
```

## parses: tree

```
Document[0,19]
  childNodes[0]: Comment[0,18] value="hello world"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[19,19]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!--hello world-->

```

## prints {"mode":"copy"}: code

```
<!--hello world-->

```
