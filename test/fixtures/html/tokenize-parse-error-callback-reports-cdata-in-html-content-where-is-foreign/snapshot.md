## tokenizes: tokens

```
warning[0,9]:cdata-in-html-content comment[0,13|2,12|0,2]<! end=13
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,13] value="[CDATA[a]]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,9]:cdata-in-html-content warning[13,13]:expected-doctype-but-got-eof
```

## parses {"entry":"tokenize","options":{"isForeign":false},"visit":true}: tokens

```
warning[0,9]:cdata-in-html-content comment[0,13|2,12|0,2]<! end=13
```

## parses {"entry":"tokenize","options":{"isForeign":false},"visit":true}: callbacks

```
isForeign=false
```
