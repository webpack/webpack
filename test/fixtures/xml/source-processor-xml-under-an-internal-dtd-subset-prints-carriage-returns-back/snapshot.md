## tokenizes: tokens

```
open[0,3|1,2] text[3,9] comment[9,20|13,17|9,13]<!-- comment[20,30|22,28|20,22]<? comment[30,46|39,43|30,39]<![CDATA[ close[46,50|48,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,50] name="d" name[1,2] content[3,46] startTag[0,3] endTag[46,50]
    childNodes[0]: Text[3,9] value="a\nb\nc"
    childNodes[1]: Comment[9,20] value="x\ny"
    childNodes[2]: ProcessingInstruction[20,30] name="p" value="a\nb"
    childNodes[3]: Text[30,46] value="q\nr"
```

## prints {"xml":true,"mode":"minify"}: code

```
"<d>a\nb\nc<?p a\r\nb?>q\nr</d>"
```

## prints {"xml":true,"mode":"beautify"}: code

```
"<d>a\r\nb\rc<!--x\r\ny--><?p a\r\nb?><![CDATA[q\r\nr]]></d>"
```
