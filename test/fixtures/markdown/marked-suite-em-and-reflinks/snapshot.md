## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:data[0,25] exit:data[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,55] enter:chunk-text[27,54] enter:emphasis[27,43] enter:attention-sequence[27,28] exit:attention-sequence[27,28] enter:chunk-text[28,42] enter:data[28,34] exit:data[28,34] enter:data[34,42] exit:data[34,42] exit:chunk-text[28,42] enter:attention-sequence[42,43] exit:attention-sequence[42,43] exit:emphasis[27,43] enter:data[43,54] exit:data[43,54] exit:chunk-text[27,54] exit:paragraph[27,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:paragraph[56,84] enter:chunk-text[56,83] enter:emphasis[56,68] enter:attention-sequence[56,57] exit:attention-sequence[56,57] enter:chunk-text[57,67] enter:data[57,63] exit:data[57,63] enter:data[63,67] exit:data[63,67] exit:chunk-text[57,67] enter:attention-sequence[67,68] exit:attention-sequence[67,68] exit:emphasis[56,68] enter:data[68,83] exit:data[68,83] exit:chunk-text[56,83] exit:paragraph[56,84] enter:line-ending-blank[84,85] exit:line-ending-blank[84,85] enter:paragraph[85,115] enter:chunk-text[85,114] enter:emphasis[85,97] enter:attention-sequence[85,86] exit:attention-sequence[85,86] enter:chunk-text[86,96] enter:data[86,92] exit:data[86,92] enter:data[92,96] exit:data[92,96] exit:chunk-text[86,96] enter:attention-sequence[96,97] exit:attention-sequence[96,97] exit:emphasis[85,97] enter:data[97,98] exit:data[97,98] enter:emphasis[98,113] enter:attention-sequence[98,99] exit:attention-sequence[98,99] enter:chunk-text[99,112] enter:data[99,112] exit:data[99,112] exit:chunk-text[99,112] enter:attention-sequence[112,113] exit:attention-sequence[112,113] exit:emphasis[98,113] enter:data[113,114] exit:data[113,114] exit:chunk-text[85,114] exit:paragraph[85,115] enter:line-ending-blank[115,116] exit:line-ending-blank[115,116] enter:paragraph[116,147] enter:chunk-text[116,146] enter:emphasis[116,132] enter:attention-sequence[116,117] exit:attention-sequence[116,117] enter:chunk-text[117,131] enter:data[117,123] exit:data[117,123] enter:data[123,131] exit:data[123,131] exit:chunk-text[117,131] enter:attention-sequence[131,132] exit:attention-sequence[131,132] exit:emphasis[116,132] enter:data[132,146] exit:data[132,146] exit:chunk-text[116,146] exit:paragraph[116,147] enter:line-ending-blank[147,148] exit:line-ending-blank[147,148] enter:paragraph[148,176] enter:chunk-text[148,175] enter:emphasis[148,174] enter:attention-sequence[148,149] exit:attention-sequence[148,149] enter:chunk-text[149,173] enter:data[149,155] exit:data[149,155] enter:data[155,173] exit:data[155,173] exit:chunk-text[149,173] enter:attention-sequence[173,174] exit:attention-sequence[173,174] exit:emphasis[148,174] enter:data[174,175] exit:data[174,175] exit:chunk-text[148,175] exit:paragraph[148,176] enter:line-ending-blank[176,177] exit:line-ending-blank[176,177] enter:paragraph[177,206] enter:chunk-text[177,205] enter:data[177,205] exit:data[177,205] exit:chunk-text[177,205] exit:paragraph[177,206] enter:line-ending-blank[206,207] exit:line-ending-blank[206,207] enter:paragraph[207,233] enter:chunk-text[207,232] enter:data[207,232] exit:data[207,232] exit:chunk-text[207,232] exit:paragraph[207,233] end=233
```

## parses: tree

```
Root[0,233]
  children[0]: Definition[0,26] name="reflink*top" value="reflink*top" url[15,25]
  children[1]: Paragraph[27,55]
    children[0]: Emphasis[27,53]
      children[0]: Text[28,34] value="Hello "
      children[1]: LinkReference[34,47] name="reflink*top" value="reflink*top"
        children: Text[35,46] value="reflink*top"
      children[2]: Text[47,52] value=" guys"
    children[1]: Text[53,54] value="!"
  children[2]: Paragraph[56,84]
    children[0]: Emphasis[56,68]
      children: Text[57,67] value="Hello [not"
    children[1]: Text[68,83] value="reflink] guys*!"
  children[3]: Paragraph[85,115]
    children[0]: Emphasis[85,97]
      children: Text[86,96] value="Hello [not"
    children[1]: Text[97,98] value="a"
    children[2]: Emphasis[98,113]
      children: Text[99,112] value="reflink] guys"
    children[3]: Text[113,114] value="!"
  children[4]: Paragraph[116,147]
    children[0]: Emphasis[116,145]
      children[0]: Text[117,123] value="Hello "
      children[1]: LinkReference[123,139] name="reflink*bottom" value="reflink*bottom"
        children: Text[124,138] value="reflink*bottom"
      children[2]: Text[139,144] value=" guys"
    children[1]: Text[145,146] value="!"
  children[5]: Paragraph[148,176]
    children[0]: Emphasis[148,174]
      children[0]: Text[149,155] value="Hello "
      children[1]: LinkReference[155,168] name="reflinknoem" value="reflinknoem"
        children: Text[156,167] value="reflinknoem"
      children[2]: Text[168,173] value=" guys"
    children[1]: Text[174,175] value="!"
  children[6]: Definition[177,206] name="reflink*bottom" value="reflink*bottom" url[195,205]
  children[7]: Definition[207,233] name="reflinknoem" value="reflinknoem" url[222,232]
```

## prints {"mode":"beautify"}: code

```
[reflink*top]: theaddress

*Hello [reflink*top] guys*!

*Hello [not*reflink] guys*!

*Hello [not*a*reflink] guys*!

*Hello [reflink*bottom] guys*!

*Hello [reflinknoem] guys*!

[reflink*bottom]: theaddress

[reflinknoem]: theaddress
```

## prints {"mode":"copy"}: code

```
[reflink*top]: theaddress

*Hello [reflink*top] guys*!

*Hello [not*reflink] guys*!

*Hello [not*a*reflink] guys*!

*Hello [reflink*bottom] guys*!

*Hello [reflinknoem] guys*!

[reflink*bottom]: theaddress

[reflinknoem]: theaddress

```
