## tokenizes: tokens

```
attr[3,4|5,13] attr[14,15|-1,-1] attr[16,17|19,20|18,19|20,21]" attr[24,25|27,28|26,27|28,29]" open[0,30|1,2] text[30,44] comment[44,60|46,59|44,46]<! attr[63,64|66,67|65,66|67,68]" open[60,68|61,62] open[68,72|69,70|70,71]/ close[72,76|74,75] comment[76,97|85,97|76,85]<![CDATA[ end=97
```

## parses: tree

```
Document[0,97]
  childNodes[0]: Element[0,76] name="r" name[1,2] content[30,72] startTag[0,30] endTag[72,76]
    attributes[0]: Attribute[3,13] name="a" value="unquoted" name[3,4] value[5,13]
    attributes[1]: Attribute[14,15] name="b" name[14,15]
    attributes[2]: Attribute[16,21] name="c" value="x" name[16,17] value[19,20]
    attributes[3]: Attribute[24,29] name="d" value="y" name[24,25] value[27,28]
    childNodes[0]: Text[30,44] value="1 < 2 & <3"
    childNodes[1]: Comment[44,60] value="ELEMENT e ANY"
    childNodes[2]: Element[68,72] name="u" selfClosing name[69,70] content[72,72] startTag[68,72]
  childNodes[1]: Comment[76,97] value="never closed"
```

## prints {"mode":"beautify"}: code

```
<r a=unquoted b c="x" / d="y">1 < 2 &amp; <3<!ELEMENT e ANY><u/></r><![CDATA[never closed>
```

## prints {"mode":"minify"}: code

```
<r a="unquoted" b="" c="x" d="y">1 &lt; 2 &amp; &lt;3<u/></r>
```

## prints {"mode":"copy"}: code

```
<r a=unquoted b c="x" / d="y">1 < 2 &amp; <3<!ELEMENT e ANY><t x="1"<u/></r><![CDATA[never closed
```
