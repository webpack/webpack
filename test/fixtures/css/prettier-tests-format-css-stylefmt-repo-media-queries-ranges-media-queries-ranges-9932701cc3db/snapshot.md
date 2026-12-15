## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] delim[15,16] whitespace[16,17] dimension[17,22|17,20|20,22]integer right-parenthesis[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-parenthesis[28,29] ident[29,34] whitespace[34,35] delim[35,36] delim[36,37] whitespace[37,38] dimension[38,44|38,42|42,44]integer right-parenthesis[44,45] whitespace[45,46] left-curly-bracket[46,47] whitespace[47,50] delim[50,51] ident[51,55] whitespace[55,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,66] semicolon[66,67] right-curly-bracket[67,68] whitespace[68,69] right-curly-bracket[69,70] whitespace[70,71] at-keyword[71,84|72,84] whitespace[84,85] ident[85,105] whitespace[105,106] left-parenthesis[106,107] whitespace[107,111] ident[111,116] whitespace[116,120] delim[120,121] delim[121,122] dimension[122,127|122,125|125,127]integer whitespace[127,132] right-parenthesis[132,133] whitespace[133,134] ident[134,137] whitespace[137,138] left-parenthesis[138,139] ident[139,144] delim[144,145] delim[145,146] whitespace[146,150] dimension[150,156|150,154|154,156]integer whitespace[156,160] right-parenthesis[160,161] whitespace[161,162] semicolon[162,163] whitespace[163,164] at-keyword[164,170|165,170] whitespace[170,171] left-parenthesis[171,172] whitespace[172,179] ident[179,199] whitespace[199,200] right-parenthesis[200,201] left-curly-bracket[201,202] whitespace[202,205] delim[205,206] ident[206,210] left-curly-bracket[210,211] ident[211,216] colon[216,217] ident[217,221] semicolon[221,222] right-curly-bracket[222,223] right-curly-bracket[223,224] whitespace[224,225] end=225
```

## parses: tree

```
Stylesheet[0,225]
  rules[0]: AtRule[0,70] name="media" name[1,6] block[46,70]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,23] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value=">"
      value[3]: Delim[15,16] value="="
      value[4]: Whitespace[16,17] value=" "
      value[5]: Dimension[17,22] name="px" value=500 integer name[20,22] value[17,20]
    prelude[2]: Whitespace[23,24] value=" "
    prelude[3]: Ident[24,27] value="and"
    prelude[4]: Whitespace[27,28] value=" "
    prelude[5]: SimpleBlock[28,45] value="("
      value[0]: Ident[29,34] value="width"
      value[1]: Whitespace[34,35] value=" "
      value[2]: Delim[35,36] value="<"
      value[3]: Delim[36,37] value="="
      value[4]: Whitespace[37,38] value=" "
      value[5]: Dimension[38,44] name="px" value=1200 integer name[42,44] value[38,42]
    prelude[6]: Whitespace[45,46] value=" "
    rules: QualifiedRule[50,68] block[56,68]
      prelude[0]: Delim[50,51] value="."
      prelude[1]: Ident[51,55] value="rule"
      prelude[2]: Whitespace[55,56] value=" "
      declarations: Declaration[57,66] name="color" name[57,62] value[63,66]
        value: Ident[63,66] value="red"
  rules[1]: AtRule[71,162] name="custom-media" name[72,84]
    prelude[0]: Whitespace[84,85] value=" "
    prelude[1]: Ident[85,105] value="--only-medium-screen"
    prelude[2]: Whitespace[105,106] value=" "
    prelude[3]: SimpleBlock[106,133] value="("
      value[0]: Whitespace[107,111] value="    "
      value[1]: Ident[111,116] value="width"
      value[2]: Whitespace[116,120] value="    "
      value[3]: Delim[120,121] value=">"
      value[4]: Delim[121,122] value="="
      value[5]: Dimension[122,127] name="px" value=500 integer name[125,127] value[122,125]
      value[6]: Whitespace[127,132] value="     "
    prelude[4]: Whitespace[133,134] value=" "
    prelude[5]: Ident[134,137] value="and"
    prelude[6]: Whitespace[137,138] value=" "
    prelude[7]: SimpleBlock[138,161] value="("
      value[0]: Ident[139,144] value="width"
      value[1]: Delim[144,145] value="<"
      value[2]: Delim[145,146] value="="
      value[3]: Whitespace[146,150] value="    "
      value[4]: Dimension[150,156] name="px" value=1200 integer name[154,156] value[150,154]
      value[5]: Whitespace[156,160] value="    "
    prelude[8]: Whitespace[161,162] value=" "
  rules[2]: AtRule[164,224] name="media" name[165,170] block[201,224]
    prelude[0]: Whitespace[170,171] value=" "
    prelude[1]: SimpleBlock[171,201] value="("
      value[0]: Whitespace[172,179] value="       "
      value[1]: Ident[179,199] value="--only-medium-screen"
      value[2]: Whitespace[199,200] value=" "
    rules: QualifiedRule[205,223] block[210,223]
      prelude[0]: Delim[205,206] value="."
      prelude[1]: Ident[206,210] value="rule"
      declarations: Declaration[211,221] name="color" name[211,216] value[217,221]
        value: Ident[217,221] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media (width >= 500px) and (width <= 1200px) {
  .rule {
    color: red;
  }
}
@custom-media --only-medium-screen (    width    >=500px     ) and (width<=    1200px    );
@media (       --only-medium-screen ) {
  .rule {
    color: blue;
  }
}
```

## prints {"mode":"minify"}: code

```
@media (500px<=width<=1200px){.rule{color:red}}@custom-media --only-medium-screen (500px<=width<=1200px);@media (--only-medium-screen){.rule{color:blue}}
```

## prints {"mode":"copy"}: code

```
@media (width >= 500px) and (width <= 1200px) {
  .rule {color:red;}
}
@custom-media --only-medium-screen (    width    >=500px     ) and (width<=    1200px    ) ;
@media (       --only-medium-screen ){
  .rule{color:blue;}}

```
