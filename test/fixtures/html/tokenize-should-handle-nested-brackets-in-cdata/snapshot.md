## tokenizes: tokens

```
warning[0,9]:cdata-in-html-content comment[0,18|2,17|0,2]<! end=18
```

## parses: tree

```
Document[0,18]
  childNodes[0]: Comment[0,18] value="[CDATA[a]b]]c]]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,9]:cdata-in-html-content warning[18,18]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<![CDATA[a]b]]c]]>
```
