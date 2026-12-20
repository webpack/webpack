## tokenizes: tokens

```
warning[0,9]:cdata-in-html-content comment[0,15|2,14|0,2]<! end=15
```

## parses: tree

```
Document[0,15]
  childNodes[0]: Comment[0,15] value="[CDATA[a]x]]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,9]:cdata-in-html-content warning[15,15]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<![CDATA[a]x]]>
```
