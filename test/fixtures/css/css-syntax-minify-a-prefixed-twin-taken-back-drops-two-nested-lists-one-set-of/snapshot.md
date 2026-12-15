## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] colon[5,6] colon[6,7] ident[7,23] comma[23,24] delim[24,25] ident[25,26] colon[26,27] colon[27,28] ident[28,44] left-curly-bracket[44,45] ident[45,46] colon[46,47] number[47,48]integer right-curly-bracket[48,49] delim[49,50] ident[50,51] colon[51,52] colon[52,53] ident[53,69] comma[69,70] delim[70,71] ident[71,72] colon[72,73] colon[73,74] ident[74,90] left-curly-bracket[90,91] ident[91,92] colon[92,93] number[93,94]integer right-curly-bracket[94,95] delim[95,96] ident[96,97] colon[97,98] colon[98,99] ident[99,110] left-curly-bracket[110,111] ident[111,112] colon[112,113] number[113,114]integer right-curly-bracket[114,115] delim[115,116] ident[116,117] colon[117,118] colon[118,119] ident[119,130] left-curly-bracket[130,131] ident[131,132] colon[132,133] number[133,134]integer right-curly-bracket[134,135] delim[135,136] ident[136,137] colon[137,138] colon[138,139] ident[139,150] left-curly-bracket[150,151] ident[151,152] colon[152,153] number[153,154]integer right-curly-bracket[154,155] right-curly-bracket[155,156] end=156
```

## parses: tree

```
Stylesheet[0,156]
  rules: QualifiedRule[0,156] block[2,156]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,49] block[44,49]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      prelude[2]: Colon[5,6] value=":"
      prelude[3]: Colon[6,7] value=":"
      prelude[4]: Ident[7,23] value="-moz-placeholder"
      prelude[5]: Comma[23,24] value=","
      prelude[6]: Delim[24,25] value="."
      prelude[7]: Ident[25,26] value="b"
      prelude[8]: Colon[26,27] value=":"
      prelude[9]: Colon[27,28] value=":"
      prelude[10]: Ident[28,44] value="-moz-placeholder"
      declarations: Declaration[45,48] name="x" name[45,46] value[47,48]
        value: Number[47,48] value=1 integer value[47,48]
    rules[1]: QualifiedRule[49,95] block[90,95]
      prelude[0]: Delim[49,50] value="."
      prelude[1]: Ident[50,51] value="a"
      prelude[2]: Colon[51,52] value=":"
      prelude[3]: Colon[52,53] value=":"
      prelude[4]: Ident[53,69] value="-moz-placeholder"
      prelude[5]: Comma[69,70] value=","
      prelude[6]: Delim[70,71] value="."
      prelude[7]: Ident[71,72] value="c"
      prelude[8]: Colon[72,73] value=":"
      prelude[9]: Colon[73,74] value=":"
      prelude[10]: Ident[74,90] value="-moz-placeholder"
      declarations: Declaration[91,94] name="y" name[91,92] value[93,94]
        value: Number[93,94] value=1 integer value[93,94]
    rules[2]: QualifiedRule[95,115] block[110,115]
      prelude[0]: Delim[95,96] value="."
      prelude[1]: Ident[96,97] value="a"
      prelude[2]: Colon[97,98] value=":"
      prelude[3]: Colon[98,99] value=":"
      prelude[4]: Ident[99,110] value="placeholder"
      declarations: Declaration[111,114] name="z" name[111,112] value[113,114]
        value: Number[113,114] value=1 integer value[113,114]
    rules[3]: QualifiedRule[115,135] block[130,135]
      prelude[0]: Delim[115,116] value="."
      prelude[1]: Ident[116,117] value="b"
      prelude[2]: Colon[117,118] value=":"
      prelude[3]: Colon[118,119] value=":"
      prelude[4]: Ident[119,130] value="placeholder"
      declarations: Declaration[131,134] name="z" name[131,132] value[133,134]
        value: Number[133,134] value=1 integer value[133,134]
    rules[4]: QualifiedRule[135,155] block[150,155]
      prelude[0]: Delim[135,136] value="."
      prelude[1]: Ident[136,137] value="c"
      prelude[2]: Colon[137,138] value=":"
      prelude[3]: Colon[138,139] value=":"
      prelude[4]: Ident[139,150] value="placeholder"
      declarations: Declaration[151,154] name="z" name[151,152] value[153,154]
        value: Number[153,154] value=1 integer value[153,154]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a::-moz-placeholder,
  .b::-moz-placeholder {
    x: 1;
  }
  .a::-moz-placeholder,
  .c::-moz-placeholder {
    y: 1;
  }
  .a::placeholder {
    z: 1;
  }
  .b::placeholder {
    z: 1;
  }
  .c::placeholder {
    z: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a::-moz-placeholder,.b::-moz-placeholder{x:1}.a::-moz-placeholder,.c::-moz-placeholder{y:1}.a::placeholder,.b::placeholder,.c::placeholder{z:1}}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]}}: code

```
.p{.a::placeholder,.b::placeholder,.c::placeholder{z:1}}
```

## prints {"mode":"copy"}: code

```
.p{.a::-moz-placeholder,.b::-moz-placeholder{x:1}.a::-moz-placeholder,.c::-moz-placeholder{y:1}.a::placeholder{z:1}.b::placeholder{z:1}.c::placeholder{z:1}}
```
