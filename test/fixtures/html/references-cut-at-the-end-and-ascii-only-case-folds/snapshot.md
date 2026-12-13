## tokenizes: tokens

```
attr[3,8|10,11|9,10|11,12]" open[0,13|1,2] text[13,14] close[14,18|16,17] open[18,21|19,20] warning[23,24]:absence-of-digits-in-numeric-character-reference text[21,23] close[23,27|25,26] open[27,30|28,29] warning[33,34]:absence-of-digits-in-numeric-character-reference text[30,33] close[33,37|35,36] open[37,40|38,39] warning[44,45]:missing-semicolon-after-character-reference text[40,44] close[44,48|46,47] open[48,51|49,50] warning[56,57]:missing-semicolon-after-character-reference warning[51,56]:control-character-reference text[51,56] close[56,60|58,59] open[60,63|61,62] warning[67,68]:missing-semicolon-after-character-reference text[63,67] close[67,71|69,70] open[71,74|72,73] text[74,77] close[77,81|79,80] text[81,82] attr[89,93|95,101|94,95|101,102]" open[82,103|83,88] text[103,104] open[104,109|105,108] open[109,124|110,123] open[124,127|125,126] text[127,129] close[129,133|131,132] close[133,149|135,148] open[149,155|150,154] text[155,156] close[156,163|158,162] close[163,169|165,168] text[169,170] open[170,176|171,175] attr[192,200|202,211|201,202|211,212]" open[176,213|177,191] open[213,216|214,215] text[216,217] close[217,221|219,220] close[221,238|223,237] close[238,245|240,244] text[245,246] open[246,251|247,250] attr[261,275|277,281|276,277|281,282]" open[251,283|252,260] text[283,284] close[284,295|286,294] close[295,301|297,300] text[301,302] end=302
```

## parses: tree

```
Document[0,302]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,18] name="p" name[1,2] content[13,14] startTag[0,13] endTag[14,18]
        attributes: Attribute[3,12] name="title" value="&" name[3,8] value[10,11]
        childNodes: Text[13,14] value="&"
      childNodes[1]: Element[18,27] name="p" name[19,20] content[21,23] startTag[18,21] endTag[23,27]
        childNodes: Text[21,23] value="&#"
      childNodes[2]: Element[27,37] name="p" name[28,29] content[30,33] startTag[27,30] endTag[33,37]
        childNodes: Text[30,33] value="&#x"
      childNodes[3]: Element[37,48] name="p" name[38,39] content[40,44] startTag[37,40] endTag[44,48]
        childNodes: Text[40,44] value="\f"
      childNodes[4]: Element[48,60] name="p" name[49,50] content[51,56] startTag[48,51] endTag[56,60]
        childNodes: Text[51,56] value="\u001f"
      childNodes[5]: Element[60,71] name="p" name[61,62] content[63,67] startTag[60,63] endTag[67,71]
        childNodes: Text[63,67] value="&"
      childNodes[6]: Element[71,81] name="p" name[72,73] content[74,77] startTag[71,74] endTag[77,81]
        childNodes: Text[74,77] value="&zz"
      childNodes[7]: Text[81,82] value="\n"
      childNodes[8]: Element[82,103] name="input" selfClosing name[83,88] content[103,103] startTag[82,103]
        attributes: Attribute[89,102] name="type" value="HIDDEN" name[89,93] value[95,101]
      childNodes[9]: Text[103,104] value="\n"
      childNodes[10]: Element[104,169] name="svg" svg name[105,108] content[109,163] startTag[104,109] endTag[163,169]
        childNodes[0]: Element[109,149] name="foreignObject" svg name[110,123] content[124,149] startTag[109,124]
          childNodes: Element[124,133] name="p" name[125,126] content[127,129] startTag[124,127] endTag[129,133]
            childNodes: Text[127,129] value="in"
        childNodes[1]: Element[149,163] name="desc" svg name[150,154] content[155,156] startTag[149,155] endTag[156,163]
          childNodes: Text[155,156] value="d"
      childNodes[11]: Text[169,170] value="\n"
      childNodes[12]: Element[170,245] name="math" mathml name[171,175] content[176,238] startTag[170,176] endTag[238,245]
        childNodes: Element[176,238] name="annotation-xml" mathml name[177,191] content[213,221] startTag[176,213] endTag[221,238]
          attributes: Attribute[192,212] name="encoding" value="TEXT/HTML" name[192,200] value[202,211]
          childNodes: Element[213,221] name="p" name[214,215] content[216,217] startTag[213,216] endTag[217,221]
            childNodes: Text[216,217] value="x"
      childNodes[13]: Text[245,246] value="\n"
      childNodes[14]: Element[246,301] name="div" name[247,250] content[251,295] startTag[246,251] endTag[295,301]
        childNodes: Element[251,295] name="template" name[252,260] content[283,284] startTag[251,283] endTag[284,295]
          content: DocumentFragment[0,0]
            childNodes: Text[283,284] value="s"
          attributes: Attribute[261,282] name="shadowrootmode" value="OPEN" name[261,275] value[277,281]
      childNodes[15]: Text[301,302] value="\n"
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag warning[23,24]:absence-of-digits-in-numeric-character-reference warning[33,34]:absence-of-digits-in-numeric-character-reference warning[44,45]:missing-semicolon-after-character-reference warning[56,57]:missing-semicolon-after-character-reference warning[51,56]:control-character-reference warning[67,68]:missing-semicolon-after-character-reference
```

## prints {"mode":"beautify"}: code

```
"<p title=\"&\">&amp;</p><p>&amp;#</p><p>&amp;#x</p><p>\f</p><p>\u001f</p><p>&amp;</p><p>&amp;zz</p>\n<input type=\"HIDDEN\">\n<svg><foreignObject><p>in</p></foreignObject><desc>d</desc></svg>\n<math><annotation-xml encoding=\"TEXT/HTML\"><p>x</p></annotation-xml></math>\n<div><template shadowrootmode=\"OPEN\">s</template></div>\n"
```

## prints {"mode":"minify"}: code

```
"<p title=&>&<p>&#<p>&#x<p>\f<p>\u001f<p>&<p>&zz</p>\n<input type=hidden>\n<svg><foreignObject><p>in</p></foreignObject><desc>d</desc></svg>\n<math><annotation-xml encoding=TEXT/HTML><p>x</p></annotation-xml></math>\n<div><template shadowrootmode=open>s</template></div>\n"
```

## prints {"mode":"copy"}: code

```
<p title="&">&</p><p>&#</p><p>&#x</p><p>&#12</p><p>&#x1F</p><p>&amp</p><p>&zz</p>
<input type="HIDDEN">
<svg><foreignObject><p>in</p></foreignObject><desc>d</desc></svg>
<math><annotation-xml encoding="TEXT/HTML"><p>x</p></annotation-xml></math>
<div><template shadowrootmode="OPEN">s</template></div>

```
