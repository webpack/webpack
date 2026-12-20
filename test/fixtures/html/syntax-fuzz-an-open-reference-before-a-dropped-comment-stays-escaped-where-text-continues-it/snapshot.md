## tokenizes: tokens

```
open[0,3|1,2] text[3,7] warning[7,9]:incorrectly-opened-comment comment[7,10|9,9|7,9]<! text[10,12] open[12,15|13,14] warning[18,19]:absence-of-digits-in-numeric-character-reference text[15,18] warning[18,20]:incorrectly-opened-comment comment[18,21|20,20|18,20]<! text[21,22] open[22,25|23,24] warning[29,30]:absence-of-digits-in-numeric-character-reference text[25,29] warning[29,31]:incorrectly-opened-comment comment[29,32|31,31|29,31]<! text[32,33] open[33,36|34,35] text[36,38] warning[38,40]:incorrectly-opened-comment comment[38,41|40,40|38,40]<! text[41,43] open[43,46|44,45] warning[49,50]:absence-of-digits-in-numeric-character-reference text[46,49] warning[49,51]:incorrectly-opened-comment comment[49,52|51,51|49,51]<! text[52,54] open[54,57|55,56] text[57,58] warning[58,60]:incorrectly-opened-comment comment[58,61|60,60|58,60]<! text[61,62] warning[62,64]:incorrectly-opened-comment comment[62,65|64,64|62,64]<! text[65,66] open[66,69|67,68] text[69,73] warning[73,75]:incorrectly-opened-comment comment[73,76|75,75|73,75]<! text[76,77] warning[77,79]:incorrectly-opened-comment comment[77,80|79,79|77,79]<! text[80,81] open[81,84|82,83] text[84,85] warning[85,87]:incorrectly-opened-comment comment[85,88|87,87|85,87]<! text[88,95] warning[95,97]:incorrectly-opened-comment comment[95,98|97,97|95,97]<! text[98,123] end=123
```

## parses: tree

```
Document[0,123]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,12] name="p" name[1,2] content[3,12] startTag[0,3]
        childNodes[0]: Text[3,7] value="a&am"
        childNodes[1]: Comment[7,10]
        childNodes[2]: Text[10,12] value="p;"
      childNodes[1]: Element[12,22] name="p" name[13,14] content[15,22] startTag[12,15]
        childNodes[0]: Text[15,18] value="a&#"
        childNodes[1]: Comment[18,21]
        childNodes[2]: Text[21,22] value="1"
      childNodes[2]: Element[22,33] name="p" name[23,24] content[25,33] startTag[22,25]
        childNodes[0]: Text[25,29] value="a&#x"
        childNodes[1]: Comment[29,32]
        childNodes[2]: Text[32,33] value="a"
      childNodes[3]: Element[33,43] name="p" name[34,35] content[36,43] startTag[33,36]
        childNodes[0]: Text[36,38] value="a&"
        childNodes[1]: Comment[38,41]
        childNodes[2]: Text[41,43] value="#1"
      childNodes[4]: Element[43,54] name="p" name[44,45] content[46,54] startTag[43,46]
        childNodes[0]: Text[46,49] value="a&#"
        childNodes[1]: Comment[49,52]
        childNodes[2]: Text[52,54] value="x1"
      childNodes[5]: Element[54,66] name="p" name[55,56] content[57,66] startTag[54,57]
        childNodes[0]: Text[57,58] value="&"
        childNodes[1]: Comment[58,61]
        childNodes[2]: Text[61,62] value="#"
        childNodes[3]: Comment[62,65]
        childNodes[4]: Text[65,66] value="1"
      childNodes[6]: Element[66,81] name="p" name[67,68] content[69,81] startTag[66,69]
        childNodes[0]: Text[69,73] value="a&am"
        childNodes[1]: Comment[73,76]
        childNodes[2]: Text[76,77] value="p"
        childNodes[3]: Comment[77,80]
        childNodes[4]: Text[80,81] value=";"
      childNodes[7]: Element[81,123] name="p" name[82,83] content[84,123] startTag[81,84]
        childNodes[0]: Text[84,85] value="&"
        childNodes[1]: Comment[85,88]
        childNodes[2]: Text[88,95] value="Counter"
        childNodes[3]: Comment[95,98]
        childNodes[4]: Text[98,123] value="ClockwiseContourIntegral;"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[7,9]:incorrectly-opened-comment warning[18,19]:absence-of-digits-in-numeric-character-reference warning[18,20]:incorrectly-opened-comment warning[29,30]:absence-of-digits-in-numeric-character-reference warning[29,31]:incorrectly-opened-comment warning[38,40]:incorrectly-opened-comment warning[49,50]:absence-of-digits-in-numeric-character-reference warning[49,51]:incorrectly-opened-comment warning[58,60]:incorrectly-opened-comment warning[62,64]:incorrectly-opened-comment warning[73,75]:incorrectly-opened-comment warning[77,79]:incorrectly-opened-comment warning[85,87]:incorrectly-opened-comment warning[95,97]:incorrectly-opened-comment
```

## prints {"mode":"beautify"}: code

```
<p
  >a&amp;am<!>p;</p
><p
  >a&amp;#<!>1</p
><p
  >a&amp;#x<!>a</p
><p
  >a&amp;<!>#1</p
><p
  >a&amp;#<!>x1</p
><p
  >&amp;<!>#<!>1</p
><p>a&amp;am<!>p<!>;</p><p>&amp;<!>Counter<!>ClockwiseContourIntegral;</p>
```

## prints {"mode":"minify"}: code

```
<p>a&amp;amp;<p>a&amp;#1<p>a&amp;#xa<p>a&amp;#1<p>a&amp;#x1<p>&amp;#1<p>a&amp;amp;<p>&amp;CounterClockwiseContourIntegral;
```

## prints {"mode":"copy"}: code

```
<p>a&am<!>p;<p>a&#<!>1<p>a&#x<!>a<p>a&<!>#1<p>a&#<!>x1<p>&<!>#<!>1<p>a&am<!>p<!>;<p>&<!>Counter<!>ClockwiseContourIntegral;
```
