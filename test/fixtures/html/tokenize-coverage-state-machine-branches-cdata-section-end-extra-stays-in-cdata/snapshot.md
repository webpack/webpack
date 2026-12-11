## tokenizes: tokens

```
warning[0,9]:cdata-in-html-content comment[0,14|2,13|0,2]<! end=14
```

## parses: tree

```
Document[0,14]
  childNodes[0]: Comment[0,14] value="[CDATA[a]]]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,9]:cdata-in-html-content warning[14,14]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<![CDATA[a]]]>
```
