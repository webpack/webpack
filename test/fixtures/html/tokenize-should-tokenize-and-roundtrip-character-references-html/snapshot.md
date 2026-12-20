## tokenizes: tokens

```
open[0,3|1,2] text[3,18] close[18,22|20,21] text[22,23] attr[26,30|32,44|31,32|44,45]" open[23,46|24,25] text[46,50] close[50,54|52,53] text[54,55] attr[58,62|64,73|63,64|73,74]' open[55,75|56,57] text[75,80] close[80,84|82,83] text[84,85] warning[95,96]:unexpected-character-in-unquoted-attribute-value attr[88,92|93,102] open[85,103|86,87] text[103,108] close[108,112|110,111] text[112,113] open[113,116|114,115] text[116,131] close[131,135|133,134] text[135,136] open[136,139|137,138] text[139,157] close[157,161|159,160] text[161,162] open[162,165|163,164] text[165,171] close[171,175|173,174] text[175,176] open[176,179|177,178] text[179,191] close[191,195|193,194] text[195,196] open[196,199|197,198] warning[207,208]:unknown-named-character-reference text[199,208] close[208,212|210,211] text[212,213] open[213,216|214,215] warning[220,221]:missing-semicolon-after-character-reference text[216,238] close[238,242|240,241] text[242,243] open[243,246|244,245] warning[248,249]:absence-of-digits-in-numeric-character-reference text[246,249] close[249,253|251,252] text[253,254] open[254,257|255,256] warning[260,261]:absence-of-digits-in-numeric-character-reference text[257,261] close[261,265|263,264] text[265,266] open[266,269|267,268] text[269,275] close[275,279|277,278] text[279,280] end=280
```

## parses: tree

```
Document[0,280]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,22] name="p" name[1,2] content[3,18] startTag[0,3] endTag[18,22]
        childNodes: Text[3,18] value="Tom & Jerry"
      childNodes[1]: Text[22,23] value="\n"
      childNodes[2]: Element[23,54] name="a" name[24,25] content[46,50] startTag[23,46] endTag[50,54]
        attributes: Attribute[26,45] name="href" value="?a=1&b=2" name[26,30] value[32,44]
        childNodes: Text[46,50] value="link"
      childNodes[3]: Text[54,55] value="\n"
      childNodes[4]: Element[55,84] name="a" name[56,57] content[75,80] startTag[55,75] endTag[80,84]
        attributes: Attribute[58,74] name="href" value="?x=1<2" name[58,62] value[64,73]
        childNodes: Text[75,80] value="link2"
      childNodes[5]: Text[84,85] value="\n"
      childNodes[6]: Element[85,112] name="a" name[86,87] content[103,108] startTag[85,103] endTag[108,112]
        attributes: Attribute[88,102] name="href" value="?q=1>2" name[88,92] value[93,102]
        childNodes: Text[103,108] value="link3"
      childNodes[7]: Text[112,113] value="\n"
      childNodes[8]: Element[113,135] name="p" name[114,115] content[116,131] startTag[113,116] endTag[131,135]
        childNodes: Text[116,131] value="ABC"
      childNodes[9]: Text[135,136] value="\n"
      childNodes[10]: Element[136,161] name="p" name[137,138] content[139,157] startTag[136,139] endTag[157,161]
        childNodes: Text[139,157] value="ABC"
      childNodes[11]: Text[161,162] value="\n"
      childNodes[12]: Element[162,175] name="p" name[163,164] content[165,171] startTag[162,165] endTag[171,175]
        childNodes: Text[165,171] value="A"
      childNodes[13]: Text[175,176] value="\n"
      childNodes[14]: Element[176,195] name="p" name[177,178] content[179,191] startTag[176,179] endTag[191,195]
        childNodes: Text[179,191] value="bare & alone"
      childNodes[15]: Text[195,196] value="\n"
      childNodes[16]: Element[196,212] name="p" name[197,198] content[199,208] startTag[196,199] endTag[208,212]
        childNodes: Text[199,208] value="&unknown;"
      childNodes[17]: Text[212,213] value="\n"
      childNodes[18]: Element[213,242] name="p" name[214,215] content[216,238] startTag[213,216] endTag[238,242]
        childNodes: Text[216,238] value="& without semicolon"
      childNodes[19]: Text[242,243] value="\n"
      childNodes[20]: Element[243,253] name="p" name[244,245] content[246,249] startTag[243,246] endTag[249,253]
        childNodes: Text[246,249] value="&#;"
      childNodes[21]: Text[253,254] value="\n"
      childNodes[22]: Element[254,265] name="p" name[255,256] content[257,261] startTag[254,257] endTag[261,265]
        childNodes: Text[257,261] value="&#x;"
      childNodes[23]: Text[265,266] value="\n"
      childNodes[24]: Element[266,279] name="p" name[267,268] content[269,275] startTag[266,269] endTag[275,279]
        childNodes: Text[269,275] value="ϧ"
      childNodes[25]: Text[279,280] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[95,96]:unexpected-character-in-unquoted-attribute-value warning[207,208]:unknown-named-character-reference warning[220,221]:missing-semicolon-after-character-reference warning[248,249]:absence-of-digits-in-numeric-character-reference warning[260,261]:absence-of-digits-in-numeric-character-reference
```

## prints {"mode":"beautify"}: code

```
<p>Tom &amp; Jerry</p>
<a href="?a=1&amp;b=2">link</a>
<a href="?x=1&lt;2">link2</a>
<a href=?q=1&gt;2>link3</a>
<p>&#65;&#66;&#67;</p>
<p>&#x41;&#x42;&#x43;</p>
<p>&#X41;</p>
<p>bare & alone</p>
<p>&unknown;</p>
<p>&amp without semicolon</p>
<p>&#;</p>
<p>&amp;#x;</p>
<p>&#999;</p>

```

## prints {"mode":"minify"}: code

```
<p>Tom & Jerry</p>
<a href="?a=1&b=2">link</a>
<a href="?x=1<2">link2</a>
<a href="?q=1>2">link3</a>
<p>ABC</p>
<p>ABC</p>
<p>A</p>
<p>bare & alone</p>
<p>&unknown;</p>
<p>& without semicolon</p>
<p>&#;</p>
<p>&amp;#x;</p>
<p>ϧ</p>

```

## prints {"mode":"copy"}: code

```
<p>Tom &amp; Jerry</p>
<a href="?a=1&amp;b=2">link</a>
<a href='?x=1&lt;2'>link2</a>
<a href=?q=1&gt;2>link3</a>
<p>&#65;&#66;&#67;</p>
<p>&#x41;&#x42;&#x43;</p>
<p>&#X41;</p>
<p>bare & alone</p>
<p>&unknown;</p>
<p>&amp without semicolon</p>
<p>&#;</p>
<p>&#x;</p>
<p>&#999;</p>

```
