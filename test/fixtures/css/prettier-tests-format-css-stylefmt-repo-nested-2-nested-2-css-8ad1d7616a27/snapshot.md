## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] delim[6,7] colon[7,8] ident[8,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,20] ident[20,25] colon[25,26] whitespace[26,27] ident[27,30] semicolon[30,31] whitespace[31,34] right-curly-bracket[34,35] delim[35,36] colon[36,37] ident[37,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,51] colon[51,52] ident[52,56] semicolon[56,57] right-curly-bracket[57,58] whitespace[58,60] delim[60,61] colon[61,62] function[62,72|62,71] dimension[72,74|72,73|73,74]integer number[74,76]integer right-parenthesis[76,77] whitespace[77,78] left-curly-bracket[78,79] whitespace[79,84] ident[84,89] colon[89,90] ident[90,94] semicolon[94,95] whitespace[95,98] right-curly-bracket[98,99] whitespace[99,102] delim[102,103] colon[103,104] function[104,114|104,113] ident[114,116] number[116,118]integer right-parenthesis[118,119] whitespace[119,120] left-curly-bracket[120,121] whitespace[121,122] ident[122,127] colon[127,128] whitespace[128,129] ident[129,134] semicolon[134,135] right-curly-bracket[135,136] whitespace[136,137] delim[137,138] whitespace[138,139] ident[139,141] whitespace[141,142] delim[142,143] whitespace[143,144] ident[144,145] whitespace[145,146] left-curly-bracket[146,147] whitespace[147,150] ident[150,155] colon[155,156] whitespace[156,157] ident[157,160] right-curly-bracket[160,161] whitespace[161,163] delim[163,164] ident[164,166] delim[166,167] ident[167,169] whitespace[169,170] left-curly-bracket[170,171] whitespace[171,174] ident[174,179] colon[179,180] whitespace[180,181] ident[181,185] semicolon[185,186] whitespace[186,189] right-curly-bracket[189,190] whitespace[190,191] delim[191,192] whitespace[192,193] ident[193,194] whitespace[194,195] delim[195,196] whitespace[196,197] ident[197,198] whitespace[198,199] left-curly-bracket[199,200] whitespace[200,205] ident[205,210] colon[210,211] whitespace[211,212] ident[212,217] semicolon[217,218] whitespace[218,221] right-curly-bracket[221,222] whitespace[222,225] right-curly-bracket[225,226] whitespace[226,227] end=227
```

## parses: tree

```
Stylesheet[0,227]
  rules: QualifiedRule[0,226] block[5,226]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="btn"
    prelude[2]: Whitespace[4,5] value=" "
    rules[0]: QualifiedRule[6,35] block[14,35]
      prelude[0]: Delim[6,7] value="&"
      prelude[1]: Colon[7,8] value=":"
      prelude[2]: Ident[8,13] value="hover"
      prelude[3]: Whitespace[13,14] value=" "
      declarations: Declaration[20,30] name="color" name[20,25] value[27,30]
        value: Ident[27,30] value="red"
    rules[1]: QualifiedRule[35,58] block[44,58]
      prelude[0]: Delim[35,36] value="&"
      prelude[1]: Colon[36,37] value=":"
      prelude[2]: Ident[37,43] value="active"
      prelude[3]: Whitespace[43,44] value=" "
      declarations: Declaration[46,56] name="color" name[46,51] value[52,56]
        value: Ident[52,56] value="blue"
    rules[2]: QualifiedRule[60,99] block[78,99]
      prelude[0]: Delim[60,61] value="&"
      prelude[1]: Colon[61,62] value=":"
      prelude[2]: Function[62,77] name="nth-child" name[62,71]
        value[0]: Dimension[72,74] name="n" value=5 integer name[73,74] value[72,73]
        value[1]: Number[74,76] value=1 integer value[74,76]
      prelude[3]: Whitespace[77,78] value=" "
      declarations: Declaration[84,94] name="color" name[84,89] value[90,94]
        value: Ident[90,94] value="blue"
    rules[3]: QualifiedRule[102,136] block[120,136]
      prelude[0]: Delim[102,103] value="&"
      prelude[1]: Colon[103,104] value=":"
      prelude[2]: Function[104,119] name="nth-child" name[104,113]
        value[0]: Ident[114,116] value="-n"
        value[1]: Number[116,118] value=3 integer value[116,118]
      prelude[3]: Whitespace[119,120] value=" "
      declarations: Declaration[122,134] name="color" name[122,127] value[129,134]
        value: Ident[129,134] value="green"
    rules[4]: QualifiedRule[137,161] block[146,161]
      prelude[0]: Delim[137,138] value=">"
      prelude[1]: Whitespace[138,139] value=" "
      prelude[2]: Ident[139,141] value="li"
      prelude[3]: Whitespace[141,142] value=" "
      prelude[4]: Delim[142,143] value=">"
      prelude[5]: Whitespace[143,144] value=" "
      prelude[6]: Ident[144,145] value="a"
      prelude[7]: Whitespace[145,146] value=" "
      declarations: Declaration[150,160] name="color" name[150,155] value[157,160]
        value: Ident[157,160] value="red"
    rules[5]: QualifiedRule[163,190] block[170,190]
      prelude[0]: Delim[163,164] value=">"
      prelude[1]: Ident[164,166] value="li"
      prelude[2]: Delim[166,167] value=">"
      prelude[3]: Ident[167,169] value="li"
      prelude[4]: Whitespace[169,170] value=" "
      declarations: Declaration[174,185] name="color" name[174,179] value[181,185]
        value: Ident[181,185] value="blue"
    rules[6]: QualifiedRule[191,222] block[199,222]
      prelude[0]: Delim[191,192] value=">"
      prelude[1]: Whitespace[192,193] value=" "
      prelude[2]: Ident[193,194] value="p"
      prelude[3]: Whitespace[194,195] value=" "
      prelude[4]: Delim[195,196] value="+"
      prelude[5]: Whitespace[196,197] value=" "
      prelude[6]: Ident[197,198] value="p"
      prelude[7]: Whitespace[198,199] value=" "
      declarations: Declaration[205,217] name="color" name[205,210] value[212,217]
        value: Ident[212,217] value="green"
```

## prints {"mode":"beautify"}: code

```
.btn {
  &:hover {
    color: red;
  }
  &:active {
    color: blue;
  }
  &:nth-child(5n + 1) {
    color: blue;
  }
  &:nth-child(-n + 3) {
    color: green;
  }
  > li > a {
    color: red;
  }
  > li > li {
    color: blue;
  }
  > p + p {
    color: green;
  }
}

```

## prints {"mode":"minify"}: code

```
.btn{&:hover{color:red}&:active{color:blue}&:nth-child(5n+1){color:blue}&:nth-child(-n+3){color:green}>li>a{color:red}>li>li{color:blue}>p+p{color:green}}
```

## prints {"mode":"copy"}: code

```
.btn {&:hover {
    color: red;
  }&:active {
color:blue;}  &:nth-child(5n+1) {
    color:blue;
  }
  &:nth-child(-n+3) { color: green;}
> li > a {   color: red}  >li>li {
  color: blue;
  }
> p + p {
    color: green;
  }
  }

```
