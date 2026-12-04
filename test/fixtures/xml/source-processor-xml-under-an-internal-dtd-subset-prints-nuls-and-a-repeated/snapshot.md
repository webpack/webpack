## tokenizes: tokens

```
warning[0,0]:unexpected-null-character attr[3,4|6,7|5,6|7,8]" attr[9,10|12,13|11,12|13,14]" open[0,15|1,2] text[15,16] comment[16,29|25,26|16,25]<![CDATA[ comment[29,37|33,34|29,33]<!-- close[37,41|39,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,41] name="d" name[1,2] content[15,37] startTag[0,15] endTag[37,41]
    attributes: Attribute[3,8] name="a" value="1" name[3,4] value[6,7]
    childNodes[0]: Text[15,29] value="��"
    childNodes[1]: Comment[29,37] value="�"
```

## parses: errors

```
warning[0,0]:unexpected-null-character
```

## prints {"xml":true,"mode":"minify"}: code

```
<d a="1">��</d>
```

## prints {"xml":true,"mode":"beautify"}: code

```
"<d a=\"1\" a=\"2\">\u0000<![CDATA[\u0000]]><!--\u0000--></d>"
```
