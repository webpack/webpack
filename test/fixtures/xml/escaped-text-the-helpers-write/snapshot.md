## tokenizes: tokens

```
attr[3,4|6,44|5,6|44,45]" open[0,46|1,2] text[46,59] open[59,62|60,61] comment[62,79|71,76|62,71]<![CDATA[ close[79,83|81,82] close[83,87|85,86] text[87,88] end=88
```

## parses: tree

```
Document[0,88]
  childNodes: Element[0,87] name="a" name[1,2] content[46,83] startTag[0,46] endTag[83,87]
    attributes: Attribute[3,45] name="b" value="a\"b'c<d&e\tf\ng\rh" name[3,4] value[6,44]
    childNodes[0]: Text[46,59] value="a]]>b\r"
    childNodes[1]: Element[59,83] name="c" name[60,61] content[62,79] startTag[59,62] endTag[79,83]
      childNodes: Text[62,79] value="a<b&c"
```

## prints {"mode":"beautify"}: code

```
<a b="a&quot;b'c&lt;d&amp;e&#9;f&#10;g&#13;h">a]]&gt;b&#13;<c><![CDATA[a<b&c]]></c></a>
```

## prints {"mode":"minify"}: code

```
<a b="a&quot;b'c&lt;d&amp;e&#9;f&#10;g&#13;h">a]]&gt;b&#13;<c>a&lt;b&amp;c</c></a>
```

## prints {"mode":"copy"}: code

```
<a b="a&quot;b'c&lt;d&amp;e&#9;f&#10;g&#13;h">a]]&gt;b&#13;<c><![CDATA[a<b&c]]></c></a>

```

## answers its calls: answers

```
escapeXmlAttribute("plain value", "\"") = "plain value"
escapeXmlAttribute("it's", "\"") = "it's"
escapeXmlAttribute("say \"hi\"", "'") = "say \"hi\""
escapeXmlAttribute("a\"b'c<d&e\tf\ng\rh", "\"") = "a&quot;b'c&lt;d&amp;e&#9;f&#10;g&#13;h"
escapeXmlAttribute("a\"b'c", "'") = "a\"b&apos;c"
xmlCharacterData("a>b{}") = "a>b{}"
xmlCharacterData("a]]>b\r") = "a]]&gt;b&#13;"
xmlCharacterData("a<b&c") = "<![CDATA[a<b&c]]>"
xmlCharacterData("a<b]]>") = "a&lt;b]]&gt;"
isXmlWellFormedText("a &amp; b &#38; &#x26; &undeclared;") = true
isXmlWellFormedText("a > b") = true
isXmlWellFormedText("a & b") = false
isXmlWellFormedText("&amp") = false
isXmlWellFormedText("&1a;") = false
isXmlWellFormedText("a < b") = false
```
