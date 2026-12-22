## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,22] enter:chunk-text[1,21] enter:data[1,8] exit:data[1,8] enter:link[8,20] enter:label-link[8,13] enter:label-marker[8,9] exit:label-marker[8,9] enter:label-text[9,12] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] exit:label-text[9,12] enter:label-marker[12,13] exit:label-marker[12,13] exit:label-link[8,13] enter:resource[13,20] enter:resource-destination[14,19] exit:resource-destination[14,19] exit:resource[13,20] exit:link[8,20] enter:data[20,21] exit:data[20,21] exit:chunk-text[1,21] exit:paragraph[1,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,55] enter:chunk-text[23,54] enter:link[23,53] enter:label-link[23,38] enter:label-marker[23,24] exit:label-marker[23,24] enter:label-text[24,37] enter:chunk-text[24,37] enter:data[24,37] exit:data[24,37] exit:chunk-text[24,37] exit:label-text[24,37] enter:label-marker[37,38] exit:label-marker[37,38] exit:label-link[23,38] enter:resource[38,53] enter:resource-destination[39,44] exit:resource-destination[39,44] enter:resource-title[46,51] exit:resource-title[46,51] exit:resource[38,53] exit:link[23,53] enter:data[53,54] exit:data[53,54] exit:chunk-text[23,54] exit:paragraph[23,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:paragraph[56,112] enter:chunk-text[56,111] enter:link[56,110] enter:label-link[56,71] enter:label-marker[56,57] exit:label-marker[56,57] enter:label-text[57,70] enter:chunk-text[57,70] enter:data[57,70] exit:data[57,70] exit:chunk-text[57,70] exit:label-text[57,70] enter:label-marker[70,71] exit:label-marker[70,71] exit:label-link[56,71] enter:resource[71,110] enter:resource-destination[72,77] exit:resource-destination[72,77] enter:resource-title[80,108] exit:resource-title[80,108] exit:resource[71,110] exit:link[56,110] enter:data[110,111] exit:data[110,111] exit:chunk-text[56,111] exit:paragraph[56,112] enter:line-ending-blank[112,113] exit:line-ending-blank[112,113] enter:paragraph[113,163] enter:chunk-text[113,162] enter:link[113,161] enter:label-link[113,128] enter:label-marker[113,114] exit:label-marker[113,114] enter:label-text[114,127] enter:chunk-text[114,127] enter:data[114,127] exit:data[114,127] exit:chunk-text[114,127] exit:label-text[114,127] enter:label-marker[127,128] exit:label-marker[127,128] exit:label-link[113,128] enter:resource[128,161] enter:resource-destination[129,134] exit:resource-destination[129,134] enter:resource-title[136,159] exit:resource-title[136,159] exit:resource[128,161] exit:link[113,161] enter:data[161,162] exit:data[161,162] exit:chunk-text[113,162] exit:paragraph[113,163] enter:line-ending-blank[163,164] exit:line-ending-blank[163,164] enter:paragraph[164,219] enter:chunk-text[164,218] enter:link[164,217] enter:label-link[164,179] enter:label-marker[164,165] exit:label-marker[164,165] enter:label-text[165,178] enter:chunk-text[165,178] enter:data[165,178] exit:data[165,178] exit:chunk-text[165,178] exit:label-text[165,178] enter:label-marker[178,179] exit:label-marker[178,179] exit:label-link[164,179] enter:resource[179,217] enter:resource-destination[180,185] exit:resource-destination[180,185] enter:resource-title[187,213] exit:resource-title[187,213] exit:resource[179,217] exit:link[164,217] enter:data[217,218] exit:data[217,218] exit:chunk-text[164,218] exit:paragraph[164,219] enter:line-ending-blank[219,220] exit:line-ending-blank[219,220] enter:paragraph[220,255] enter:chunk-text[220,254] enter:data[220,254] exit:data[220,254] exit:chunk-text[220,254] exit:paragraph[220,255] enter:line-ending-blank[255,256] exit:line-ending-blank[255,256] enter:paragraph[256,317] enter:chunk-text[256,316] enter:data[256,316] exit:data[256,316] exit:chunk-text[256,316] exit:paragraph[256,317] enter:line-ending-blank[317,318] exit:line-ending-blank[317,318] enter:paragraph[318,329] enter:chunk-text[318,328] enter:link[318,327] enter:label-link[318,325] enter:label-marker[318,319] exit:label-marker[318,319] enter:label-text[319,324] enter:chunk-text[319,324] enter:data[319,324] exit:data[319,324] exit:chunk-text[319,324] exit:label-text[319,324] enter:label-marker[324,325] exit:label-marker[324,325] exit:label-link[318,325] enter:resource[325,327] enter:resource-destination[326,326] exit:resource-destination[326,326] exit:resource[325,327] exit:link[318,327] enter:data[327,328] exit:data[327,328] exit:chunk-text[318,328] exit:paragraph[318,329] end=329
```

## parses: tree

```
Root[0,329]
  children[0]: Paragraph[1,22]
    children[0]: Text[1,8] value="Just a "
    children[1]: Link[8,20] url[14,19]
      children: Text[9,12] value="URL"
    children[2]: Text[20,21] value="."
  children[1]: Paragraph[23,55]
    children[0]: Link[23,53] url[39,44] title[46,51]
      children: Text[24,37] value="URL and title"
    children[1]: Text[53,54] value="."
  children[2]: Paragraph[56,112]
    children[0]: Link[56,110] url[72,77] title[80,108]
      children: Text[57,70] value="URL and title"
    children[1]: Text[110,111] value="."
  children[3]: Paragraph[113,163]
    children[0]: Link[113,161] url[129,134] title[136,159]
      children: Text[114,127] value="URL and title"
    children[1]: Text[161,162] value="."
  children[4]: Paragraph[164,219]
    children[0]: Link[164,217] url[180,185] title[187,213]
      children: Text[165,178] value="URL and title"
    children[1]: Text[217,218] value="."
  children[5]: Paragraph[220,255]
    children: Text[220,254] value="[URL and title]( /url/has space )."
  children[6]: Paragraph[256,317]
    children: Text[256,316] value="[URL and title]( /url/has space/ \"url has space and title\")."
  children[7]: Paragraph[318,329]
    children[0]: Link[318,327] url[326,326]
      children: Text[319,324] value="Empty"
    children[1]: Text[327,328] value="."
```

## prints {"mode":"beautify"}: code

```
Just a [URL](/url/).

[URL and title](/url/ "title").

[URL and title](/url/ "title preceded by two spaces").

[URL and title](/url/ "title preceded by a tab").

[URL and title](/url/ "title has spaces afterward").

[URL and title]( /url/has space ).

[URL and title]( /url/has space/ "url has space and title").

[Empty](<>).
```

## prints {"mode":"copy"}: code

```

Just a [URL](/url/).

[URL and title](/url/ "title").

[URL and title](/url/  "title preceded by two spaces").

[URL and title](/url/	"title preceded by a tab").

[URL and title](/url/ "title has spaces afterward"  ).

[URL and title]( /url/has space ).

[URL and title]( /url/has space/ "url has space and title").

[Empty]().

```
