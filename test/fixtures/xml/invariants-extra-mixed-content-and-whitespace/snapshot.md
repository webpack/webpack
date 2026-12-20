## tokenizes: tokens

```
open[0,6|1,5] text[6,24] attr[27,29|31,32|30,31|32,33]" open[24,34|25,26] text[34,40] close[40,44|42,43] text[44,56] open[56,59|57,58] comment[59,88|68,85|59,68]<![CDATA[ close[88,92|90,91] text[92,104] close[104,111|106,110] text[111,112] end=112
```

## parses: tree

```
Document[0,112]
  childNodes: Element[0,111] name="root" name[1,5] content[6,104] startTag[0,6] endTag[104,111]
    childNodes[0]: Text[6,24] value="\n  Leading text\n  "
    childNodes[1]: Element[24,44] name="a" name[25,26] content[34,40] startTag[24,34] endTag[40,44]
      attributes: Attribute[27,33] name="id" value="x" name[27,29] value[31,32]
      childNodes: Text[34,40] value="inside"
    childNodes[2]: Text[44,56] value="\n  middle\n  "
    childNodes[3]: Element[56,92] name="b" name[57,58] content[59,88] startTag[56,59] endTag[88,92]
      childNodes: Text[59,88] value="<raw>&text;</raw>"
    childNodes[4]: Text[92,104] value="\n  trailing\n"
```

## prints {"mode":"beautify"}: code

```
<root>
  Leading text
  <a id="x">inside</a>
  middle
  <b><![CDATA[<raw>&text;</raw>]]></b>
  trailing
</root>
```

## prints {"mode":"copy"}: code

```
<root>
  Leading text
  <a id="x">inside</a>
  middle
  <b><![CDATA[<raw>&text;</raw>]]></b>
  trailing
</root>

```
