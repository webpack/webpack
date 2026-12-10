## tokenizes: tokens

```
warning[0,0]:unexpected-null-character open[0,3|1,2] comment[3,18|12,15|3,12]<![CDATA[ close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,22] name="r" name[1,2] content[3,18] startTag[0,3] endTag[18,22]
    childNodes: Text[3,18] value="a�b"
```

## parses: errors

```
warning[0,0]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
"<r><![CDATA[a\u0000b]]></r>"
```

## prints {"mode":"minify"}: code

```
<r>a�b</r>
```
