## tokenizes: tokens

```
open[0,3|1,2] warning[6,7]:absence-of-digits-in-numeric-character-reference text[3,6] warning[6,8]:incorrectly-opened-comment comment[6,9|8,8|6,8]<! warning[10,11]:invalid-first-character-of-tag-name text[9,10] open[10,13|11,12] text[13,14] warning[14,16]:incorrectly-opened-comment comment[14,17|16,16|14,16]<! text[17,18] open[18,21|19,20] text[21,25] warning[25,27]:incorrectly-opened-comment comment[25,28|27,27|25,27]<! warning[29,30]:invalid-first-character-of-tag-name text[28,29] open[29,32|30,31] warning[35,36]:absence-of-digits-in-numeric-character-reference text[32,35] warning[35,37]:incorrectly-opened-comment comment[35,38|37,37|35,37]<! text[38,39] open[39,42|40,41] warning[45,46]:absence-of-digits-in-numeric-character-reference text[42,46] warning[46,48]:incorrectly-opened-comment comment[46,49|48,48|46,48]<! warning[50,51]:invalid-first-character-of-tag-name text[49,50] open[50,53|51,52] text[53,54] warning[54,56]:incorrectly-opened-comment comment[54,57|56,56|54,56]<! text[57,58] open[58,61|59,60] text[61,62] warning[62,64]:incorrectly-opened-comment comment[62,65|64,64|62,64]<! text[65,67] open[67,70|68,69] warning[72,73]:absence-of-digits-in-numeric-character-reference text[70,72] warning[72,74]:incorrectly-opened-comment comment[72,75|74,74|72,74]<! text[75,76] open[76,79|77,78] text[79,80] warning[80,82]:incorrectly-opened-comment comment[80,83|82,82|80,82]<! text[83,90] warning[90,92]:incorrectly-opened-comment comment[90,93|92,92|90,92]<! text[93,118] open[118,121|119,120] text[121,122] warning[122,124]:incorrectly-opened-comment comment[122,125|124,124|122,124]<! text[125,161] warning[161,163]:incorrectly-opened-comment comment[161,164|163,163|161,163]<! text[164,165] end=165
```

## parses: tree

```
Document[0,165]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,10] name="p" name[1,2] content[3,10] startTag[0,3]
        childNodes[0]: Text[3,6] value="&#X"
        childNodes[1]: Comment[6,9]
        childNodes[2]: Text[9,10] value="<"
      childNodes[1]: Element[10,18] name="p" name[11,12] content[13,18] startTag[10,13]
        childNodes[0]: Text[13,14] value="&"
        childNodes[1]: Comment[14,17]
        childNodes[2]: Text[17,18] value="\n"
      childNodes[2]: Element[18,29] name="p" name[19,20] content[21,29] startTag[18,21]
        childNodes[0]: Text[21,25] value="a&am"
        childNodes[1]: Comment[25,28]
        childNodes[2]: Text[28,29] value="<"
      childNodes[3]: Element[29,39] name="p" name[30,31] content[32,39] startTag[29,32]
        childNodes[0]: Text[32,35] value="a&#"
        childNodes[1]: Comment[35,38]
        childNodes[2]: Text[38,39] value="#"
      childNodes[4]: Element[39,50] name="p" name[40,41] content[42,50] startTag[39,42]
        childNodes[0]: Text[42,46] value="&#X;"
        childNodes[1]: Comment[46,49]
        childNodes[2]: Text[49,50] value="<"
      childNodes[5]: Element[50,58] name="p" name[51,52] content[53,58] startTag[50,53]
        childNodes[0]: Text[53,54] value="&"
        childNodes[1]: Comment[54,57]
        childNodes[2]: Text[57,58] value="#"
      childNodes[6]: Element[58,67] name="p" name[59,60] content[61,67] startTag[58,61]
        childNodes[0]: Text[61,62] value="&"
        childNodes[1]: Comment[62,65]
        childNodes[2]: Text[65,67] value="zz"
      childNodes[7]: Element[67,76] name="p" name[68,69] content[70,76] startTag[67,70]
        childNodes[0]: Text[70,72] value="&#"
        childNodes[1]: Comment[72,75]
        childNodes[2]: Text[75,76] value="x"
      childNodes[8]: Element[76,118] name="p" name[77,78] content[79,118] startTag[76,79]
        childNodes[0]: Text[79,80] value="&"
        childNodes[1]: Comment[80,83]
        childNodes[2]: Text[83,90] value="Counter"
        childNodes[3]: Comment[90,93]
        childNodes[4]: Text[93,118] value="ClockwiseContourIntegralx"
      childNodes[9]: Element[118,165] name="p" name[119,120] content[121,165] startTag[118,121]
        childNodes[0]: Text[121,122] value="&"
        childNodes[1]: Comment[122,125]
        childNodes[2]: Text[125,161] value="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
        childNodes[3]: Comment[161,164]
        childNodes[4]: Text[164,165] value="a"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[6,7]:absence-of-digits-in-numeric-character-reference warning[6,8]:incorrectly-opened-comment warning[10,11]:invalid-first-character-of-tag-name warning[14,16]:incorrectly-opened-comment warning[25,27]:incorrectly-opened-comment warning[29,30]:invalid-first-character-of-tag-name warning[35,36]:absence-of-digits-in-numeric-character-reference warning[35,37]:incorrectly-opened-comment warning[45,46]:absence-of-digits-in-numeric-character-reference warning[46,48]:incorrectly-opened-comment warning[50,51]:invalid-first-character-of-tag-name warning[54,56]:incorrectly-opened-comment warning[62,64]:incorrectly-opened-comment warning[72,73]:absence-of-digits-in-numeric-character-reference warning[72,74]:incorrectly-opened-comment warning[80,82]:incorrectly-opened-comment warning[90,92]:incorrectly-opened-comment warning[122,124]:incorrectly-opened-comment warning[161,163]:incorrectly-opened-comment
```

## prints {"mode":"beautify"}: code

```
<p>&amp;#X<!>&lt;</p><p>&amp;<!>
</p><p
  >a&amp;am<!>&lt;</p
><p
  >a&amp;#<!>#</p
><p
  >&amp;#X;<!>&lt;</p
><p
  >&amp;<!>#</p
><p
  >&amp;<!>zz</p
><p
  >&amp;#<!>x</p
><p
  >&amp;<!>Counter<!>ClockwiseContourIntegralx</p
><p>&amp;<!>aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa<!>a</p>
```

## prints {"mode":"minify"}: code

```
<p>&#X<<p>&
<p>a&am<<p>a&##<p>&amp;#X;<<p>&#<p>&zz<p>&#x<p>&CounterClockwiseContourIntegralx<p>&aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
```

## prints {"mode":"copy"}: code

```
<p>&#X<!><<p>&<!>\r<p>a&am<!><<p>a&#<!>#<p>&#X;<!><<p>&<!>#<p>&<!>zz<p>&#<!>x<p>&<!>Counter<!>ClockwiseContourIntegralx<p>&<!>aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa<!>a
```
