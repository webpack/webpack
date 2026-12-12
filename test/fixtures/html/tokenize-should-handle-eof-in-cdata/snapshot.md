## tokenizes: tokens

```
warning[0,9]:cdata-in-html-content comment[0,17|2,17|0,2]<! end=17
```

## parses: tree

```
Document[0,17]
  childNodes[0]: Comment[0,17] value="[CDATA[unclosed"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,9]:cdata-in-html-content warning[17,17]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<![CDATA[unclosed>
```

## prints {"mode":"copy"}: code

```
<![CDATA[unclosed
```
