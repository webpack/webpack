## tokenizes: tokens

```
enter:paragraph[0,52] enter:chunk-text[0,51] enter:label-image[0,51] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,38] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,37] enter:chunk-text[2,37] enter:data[2,8] exit:data[2,8] enter:emphasis[8,13] enter:attention-sequence[8,9] exit:attention-sequence[8,9] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] enter:attention-sequence[12,13] exit:attention-sequence[12,13] exit:emphasis[8,13] enter:data[13,14] exit:data[13,14] enter:code-text[14,20] enter:code-text-sequence[14,15] exit:code-text-sequence[14,15] enter:code-text-data[15,19] exit:code-text-data[15,19] enter:code-text-sequence[19,20] exit:code-text-sequence[19,20] exit:code-text[14,20] enter:data[20,21] exit:data[20,21] enter:label-image[21,37] enter:label-marker[21,22] exit:label-marker[21,22] enter:label-link[22,30] enter:label-marker[22,23] exit:label-marker[22,23] enter:label-text[23,29] enter:chunk-text[23,29] enter:data[23,29] exit:data[23,29] exit:chunk-text[23,29] exit:label-text[23,29] enter:label-marker[29,30] exit:label-marker[29,30] exit:label-link[22,30] enter:resource[30,37] enter:resource-destination[31,36] exit:resource-destination[31,36] exit:resource[30,37] exit:label-image[21,37] exit:chunk-text[2,37] exit:label-text[2,37] enter:label-marker[37,38] exit:label-marker[37,38] exit:label-link[1,38] enter:resource[38,51] enter:resource-destination[39,42] exit:resource-destination[39,42] enter:resource-title[44,49] exit:resource-title[44,49] exit:resource[38,51] exit:label-image[0,51] exit:chunk-text[0,51] exit:paragraph[0,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:paragraph[53,71] enter:chunk-text[53,70] enter:label-image[53,70] enter:label-marker[53,54] exit:label-marker[53,54] enter:label-link[54,65] enter:label-marker[54,55] exit:label-marker[54,55] enter:label-text[55,64] enter:chunk-text[55,64] enter:data[55,64] exit:data[55,64] exit:chunk-text[55,64] exit:label-text[55,64] enter:label-marker[64,65] exit:label-marker[64,65] exit:label-link[54,65] enter:resource[65,70] enter:resource-destination[66,69] exit:resource-destination[66,69] exit:resource[65,70] exit:label-image[53,70] exit:chunk-text[53,70] exit:paragraph[53,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:paragraph[72,94] enter:chunk-text[72,93] enter:label-image[72,93] enter:label-marker[72,73] exit:label-marker[72,73] enter:label-link[73,86] enter:label-marker[73,74] exit:label-marker[73,74] enter:label-text[74,85] enter:chunk-text[74,85] enter:data[74,78] exit:data[74,78] enter:hard-break-trailing[78,81] exit:hard-break-trailing[78,81] enter:data[81,85] exit:data[81,85] exit:chunk-text[74,85] exit:label-text[74,85] enter:label-marker[85,86] exit:label-marker[85,86] exit:label-link[73,86] enter:resource[86,93] enter:resource-destination[87,92] exit:resource-destination[87,92] exit:resource[86,93] exit:label-image[72,93] exit:chunk-text[72,93] exit:paragraph[72,94] enter:line-ending-blank[94,95] exit:line-ending-blank[94,95] enter:paragraph[95,129] enter:chunk-text[95,128] enter:label-image[95,128] enter:label-marker[95,96] exit:label-marker[95,96] enter:label-link[96,119] enter:label-marker[96,97] exit:label-marker[96,97] enter:label-text[97,118] enter:chunk-text[97,118] enter:data[97,101] exit:data[97,101] enter:html-text[101,107] exit:html-text[101,107] enter:data[107,111] exit:data[107,111] enter:html-text[111,118] exit:html-text[111,118] exit:chunk-text[97,118] exit:label-text[97,118] enter:label-marker[118,119] exit:label-marker[118,119] exit:label-link[96,119] enter:resource[119,128] enter:resource-destination[120,124] exit:resource-destination[120,124] enter:resource-title[126,126] exit:resource-title[126,126] exit:resource[119,128] exit:label-image[95,128] exit:chunk-text[95,128] exit:paragraph[95,129] enter:line-ending-blank[129,130] exit:line-ending-blank[129,130] enter:paragraph[130,136] enter:chunk-text[130,135] enter:label-image[130,135] enter:label-marker[130,131] exit:label-marker[130,131] enter:label-link[131,133] enter:label-marker[131,132] exit:label-marker[131,132] enter:label-text[132,132] exit:label-text[132,132] enter:label-marker[132,133] exit:label-marker[132,133] exit:label-link[131,133] enter:resource[133,135] enter:resource-destination[134,134] exit:resource-destination[134,134] exit:resource[133,135] exit:label-image[130,135] exit:chunk-text[130,135] exit:paragraph[130,136] end=136
```

## parses: tree

```
Root[0,136]
  children[0]: Paragraph[0,52]
    children: Image[0,51] url[39,42] title[44,49]
      children[0]: Text[2,8] value="first "
      children[1]: Emphasis[8,13]
        children: Text[9,12] value="alt"
      children[2]: Text[13,14] value=" "
      children[3]: InlineCode[14,20] value="code"
      children[4]: Text[20,21] value=" "
      children[5]: Image[21,37] url[31,36]
        children: Text[23,29] value="nested"
  children[1]: Paragraph[53,71]
    children: Image[53,70] url[66,69]
      children[0]: Text[55,59] value="soft"
      children[1]: Text[59,60] value="\n"
      children[2]: Text[60,64] value="line"
  children[2]: Paragraph[72,94]
    children: Image[72,93] url[87,92]
      children[0]: Text[74,78] value="hard"
      children[1]: Break[78,81]
      children[2]: Text[81,85] value="line"
  children[3]: Paragraph[95,129]
    children: Image[95,128] url[120,124] title[126,126]
      children[0]: Text[97,101] value="raw "
      children[1]: Html[101,107] value="<span>"
      children[2]: Text[107,111] value="html"
      children[3]: Html[111,118] value="</span>"
  children[4]: Paragraph[130,136]
    children: Image[130,135] url[134,134]
```

## prints {"mode":"beautify"}: code

```
![first *alt* `code` ![nested](inner)](one "title")

![soft
line](two)

![hard\
line](three)

![raw <span>html</span>](four "")

![](<>)

```

## prints {"mode":"copy"}: code

```
![first *alt* `code` ![nested](inner)](one "title")

![soft
line](two)

![hard  
line](three)

![raw <span>html</span>](four "")

![]()

```
