## tokenizes: tokens

```
delim[0,1] whitespace[1,2] ident[2,6] whitespace[6,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] ident[10,19] colon[19,20] whitespace[20,21] dimension[21,24|21,22|22,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] whitespace[27,28] delim[28,29] ident[29,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] delim[37,38] ident[38,42] colon[42,43] whitespace[43,44] number[44,45]integer semicolon[45,46] ident[46,52] colon[52,53] whitespace[53,54] dimension[54,59|54,57|57,59]integer semicolon[59,60] whitespace[60,61] delim[61,62] ident[62,67] colon[67,68] ident[68,71] semicolon[71,72] whitespace[72,73] delim[73,74] delim[74,75] ident[75,80] colon[80,81] ident[81,84] semicolon[84,85] whitespace[85,86] ident[86,91] colon[91,92] ident[92,97] semicolon[97,98] whitespace[98,99] ident[99,104] colon[104,105] ident[105,110] semicolon[110,111] whitespace[111,112] ident[112,117] colon[117,118] ident[118,125] semicolon[125,126] whitespace[126,127] right-curly-bracket[127,128] whitespace[128,129] end=129
```

## parses: tree

```
Stylesheet[0,129]
  rules[0]: QualifiedRule[0,27] block[9,27]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,6] value="html"
    prelude[3]: Whitespace[6,7] value=" "
    prelude[4]: Ident[7,8] value="p"
    prelude[5]: Whitespace[8,9] value=" "
    declarations: Declaration[10,24] name="font-size" name[10,19] value[21,24]
      value: Dimension[21,24] name="em" value=5 integer name[22,24] value[21,22]
  rules[1]: QualifiedRule[28,128] block[35,128]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,34] value="class"
    prelude[2]: Whitespace[34,35] value=" "
    declarations[0]: Declaration[46,59] name="_width" name[46,52] value[54,59]
      value: Dimension[54,59] name="px" value=200 integer name[57,59] value[54,57]
    declarations[1]: Declaration[86,97] name="color" name[86,91] value[92,97]
      value: Ident[92,97] value="red\t"
    declarations[2]: Declaration[99,110] name="color" name[99,104] value[105,110]
      value: Ident[105,110] value="red�"
    declarations[3]: Declaration[112,125] name="color" name[112,117] value[118,125]
      value: Ident[118,125] value="red\t�"
```

## parses: errors

```
warning[45,46]:missing-qualified-rule-block warning[71,72]:missing-qualified-rule-block warning[84,85]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
* html p {
  font-size: 5em;
}
.class {
  *zoom: 1;
  _width: 200px;
  +color: red;
  *+color: red;
  color: red\9;
  color: red\0;
  color: red\9\0;
}

```

## prints {"mode":"minify"}: code

```
* html p{font-size:5em}.class{*zoom: 1;_width:200px;+color:red;*+color:red;color:red\9;color:red�;color:red\9�}
```

## prints {"mode":"copy"}: code

```
* html p {font-size: 5em; }
.class {
*zoom: 1;_width: 200px;
+color:red;
*+color:red;
color:red\9;
color:red\0;
color:red\9\0;
}

```
