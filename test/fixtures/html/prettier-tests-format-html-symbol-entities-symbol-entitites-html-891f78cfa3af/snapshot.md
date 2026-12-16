## tokenizes: tokens

```
open[0,3|1,2] text[3,24] close[24,28|26,27] text[28,29] open[29,32|30,31] text[32,53] close[53,57|55,56] text[57,58] open[58,61|59,60] text[61,83] close[83,87|85,86] text[87,88] open[88,91|89,90] text[91,114] close[114,118|116,117] text[118,119] end=119
```

## parses: tree

```
Document[0,119]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,28] name="p" name[1,2] content[3,24] startTag[0,3] endTag[24,28]
        childNodes: Text[3,24] value="I will display €"
      childNodes[1]: Text[28,29] value="\n"
      childNodes[2]: Element[29,57] name="p" name[30,31] content[32,53] startTag[29,32] endTag[53,57]
        childNodes: Text[32,53] value="I will display !"
      childNodes[3]: Text[57,58] value="\n"
      childNodes[4]: Element[58,87] name="p" name[59,60] content[61,83] startTag[58,61] endTag[83,87]
        childNodes: Text[61,83] value="I will display €"
      childNodes[5]: Text[87,88] value="\n"
      childNodes[6]: Element[88,118] name="p" name[89,90] content[91,114] startTag[88,91] endTag[114,118]
        childNodes: Text[91,114] value="I will display €"
      childNodes[7]: Text[118,119] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>I will display &euro;</p>
<p>I will display &excl;</p>
<p>I will display &#8364;</p>
<p>I will display &#x20AC;</p>

```

## prints {"mode":"copy"}: code

```
<p>I will display &euro;</p>
<p>I will display &excl;</p>
<p>I will display &#8364;</p>
<p>I will display &#x20AC;</p>

```
