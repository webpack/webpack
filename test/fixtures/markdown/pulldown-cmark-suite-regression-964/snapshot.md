## tokenizes: tokens

```
enter:paragraph[0,51] enter:chunk-text[0,50] enter:data[0,50] exit:data[0,50] exit:chunk-text[0,50] exit:paragraph[0,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:paragraph[52,101] enter:chunk-text[52,100] enter:data[52,100] exit:data[52,100] exit:chunk-text[52,100] exit:paragraph[52,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:paragraph[102,151] enter:chunk-text[102,150] enter:data[102,150] exit:data[102,150] exit:chunk-text[102,150] exit:paragraph[102,151] enter:line-ending-blank[151,152] exit:line-ending-blank[151,152] enter:paragraph[152,201] enter:chunk-text[152,200] enter:data[152,200] exit:data[152,200] exit:chunk-text[152,200] exit:paragraph[152,201] enter:line-ending-blank[201,202] exit:line-ending-blank[201,202] enter:paragraph[202,249] enter:chunk-text[202,248] enter:data[202,248] exit:data[202,248] exit:chunk-text[202,248] exit:paragraph[202,249] enter:line-ending-blank[249,250] exit:line-ending-blank[249,250] enter:paragraph[250,297] enter:chunk-text[250,296] enter:data[250,296] exit:data[250,296] exit:chunk-text[250,296] exit:paragraph[250,297] enter:line-ending-blank[297,298] exit:line-ending-blank[297,298] enter:paragraph[298,343] enter:chunk-text[298,342] enter:data[298,342] exit:data[298,342] exit:chunk-text[298,342] exit:paragraph[298,343] enter:line-ending-blank[343,344] exit:line-ending-blank[343,344] enter:paragraph[344,391] enter:chunk-text[344,390] enter:data[344,390] exit:data[344,390] exit:chunk-text[344,390] exit:paragraph[344,391] enter:line-ending-blank[391,392] exit:line-ending-blank[391,392] enter:code-indented[392,449] exit:code-indented[392,449] enter:line-ending-blank[449,450] exit:line-ending-blank[449,450] enter:paragraph[450,499] enter:chunk-text[450,498] enter:data[450,498] exit:data[450,498] exit:chunk-text[450,498] exit:paragraph[450,499] enter:line-ending-blank[499,500] exit:line-ending-blank[499,500] enter:code-indented[500,548] exit:code-indented[500,548] enter:line-ending-blank[548,549] exit:line-ending-blank[548,549] enter:paragraph[549,595] enter:chunk-text[549,594] enter:data[549,594] exit:data[549,594] exit:chunk-text[549,594] exit:paragraph[549,595] end=595
```

## parses: tree

```
Root[0,595]
  children[0]: Paragraph[0,51]
    children[0]: Text[2,16] value="| foo | bar  |"
    children[1]: Text[16,17] value="\n"
    children[2]: Text[19,33] value="|-----|------|"
    children[3]: Text[33,34] value="\n"
    children[4]: Text[36,50] value="| baz | alef |"
  children[1]: Paragraph[52,101]
    children[0]: Text[54,68] value="| foo | bar  |"
    children[1]: Text[68,69] value="\n"
    children[2]: Text[71,85] value="|-----|------|"
    children[3]: Text[85,86] value="\n"
    children[4]: Text[86,100] value="| baz | alef |"
  children[2]: Paragraph[102,151]
    children[0]: Text[104,118] value="| foo | bar  |"
    children[1]: Text[118,119] value="\n"
    children[2]: Text[119,133] value="|-----|------|"
    children[3]: Text[133,134] value="\n"
    children[4]: Text[136,150] value="| baz | alef |"
  children[3]: Paragraph[152,201]
    children[0]: Text[152,166] value="| foo | bar  |"
    children[1]: Text[166,167] value="\n"
    children[2]: Text[169,183] value="|-----|------|"
    children[3]: Text[183,184] value="\n"
    children[4]: Text[186,200] value="| baz | alef |"
  children[4]: Paragraph[202,249]
    children[0]: Text[204,218] value="| foo | bar  |"
    children[1]: Text[218,219] value="\n"
    children[2]: Text[219,233] value="|-----|------|"
    children[3]: Text[233,234] value="\n"
    children[4]: Text[234,248] value="| baz | alef |"
  children[5]: Paragraph[250,297]
    children[0]: Text[250,264] value="| foo | bar  |"
    children[1]: Text[264,265] value="\n"
    children[2]: Text[265,279] value="|-----|------|"
    children[3]: Text[279,280] value="\n"
    children[4]: Text[282,296] value="| baz | alef |"
  children[6]: Paragraph[298,343]
    children[0]: Text[298,312] value="| foo | bar  |"
    children[1]: Text[312,313] value="\n"
    children[2]: Text[313,327] value="|-----|------|"
    children[3]: Text[327,328] value="\n"
    children[4]: Text[328,342] value="| baz | alef |"
  children[7]: Paragraph[344,391]
    children[0]: Text[344,358] value="| foo | bar  |"
    children[1]: Text[358,359] value="\n"
    children[2]: Text[361,375] value="|-----|------|"
    children[3]: Text[375,376] value="\n"
    children[4]: Text[376,390] value="| baz | alef |"
  children[8]: Code[392,449] value="| foo | bar  |\n|-----|------|\n| baz | alef |\n" indented
  children[9]: Paragraph[450,499]
    children[0]: Text[450,464] value="| foo | bar  |"
    children[1]: Text[464,465] value="\n"
    children[2]: Text[469,483] value="|-----|------|"
    children[3]: Text[483,484] value="\n"
    children[4]: Text[484,498] value="| baz | alef |"
  children[10]: Code[500,548] value="| foo | bar  |\n|-----|------|\n| baz | alef |\n" indented
  children[11]: Paragraph[549,595]
    children[0]: Text[549,563] value="| foo | bar  |"
    children[1]: Text[563,564] value="\n"
    children[2]: Text[565,579] value="|-----|------|"
    children[3]: Text[579,580] value="\n"
    children[4]: Text[580,594] value="| baz | alef |"
```

## prints {"mode":"beautify"}: code

```
| foo | bar  |
|-----|------|
| baz | alef |

| foo | bar  |
|-----|------|
| baz | alef |

| foo | bar  |
|-----|------|
| baz | alef |

| foo | bar  |
|-----|------|
| baz | alef |

| foo | bar  |
|-----|------|
| baz | alef |

| foo | bar  |
|-----|------|
| baz | alef |

| foo | bar  |
|-----|------|
| baz | alef |

| foo | bar  |
|-----|------|
| baz | alef |

    | foo | bar  |
    |-----|------|
    | baz | alef |

| foo | bar  |
|-----|------|
| baz | alef |

    | foo | bar  |
    |-----|------|
    | baz | alef |

| foo | bar  |
|-----|------|
| baz | alef |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| foo | bar |
| --- | --- |
| baz | alef |

| foo | bar |
| --- | --- |
| baz | alef |

| foo | bar |
| --- | --- |
| baz | alef |

| foo | bar |
| --- | --- |
| baz | alef |

| foo | bar |
| --- | --- |
| baz | alef |

| foo | bar |
| --- | --- |
| baz | alef |

| foo | bar |
| --- | --- |
| baz | alef |

| foo | bar |
| --- | --- |
| baz | alef |

    | foo | bar  |
    |-----|------|
    | baz | alef |

| foo | bar  |
    |-----|------|
| baz | alef |

    | foo | bar  |
    |-----|------|
    | baz | alef |

| foo | bar  |
    |-----|------|
| baz | alef |
```

## prints {"mode":"copy"}: code

```
  | foo | bar  |
  |-----|------|
  | baz | alef |

  | foo | bar  |
  |-----|------|
| baz | alef |

  | foo | bar  |
|-----|------|
  | baz | alef |

| foo | bar  |
  |-----|------|
  | baz | alef |

  | foo | bar  |
|-----|------|
| baz | alef |

| foo | bar  |
|-----|------|
  | baz | alef |

| foo | bar  |
|-----|------|
| baz | alef |

| foo | bar  |
  |-----|------|
| baz | alef |

    | foo | bar  |
    |-----|------|
    | baz | alef |

| foo | bar  |
    |-----|------|
| baz | alef |

	| foo | bar  |
	|-----|------|
	| baz | alef |

| foo | bar  |
	|-----|------|
| baz | alef |

```
