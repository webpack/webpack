## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] colon[3,4] ident[4,20] comma[20,21] delim[21,22] ident[22,23] colon[23,24] colon[24,25] ident[25,41] left-curly-bracket[41,42] ident[42,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] delim[52,53] ident[53,54] colon[54,55] colon[55,56] ident[56,72] comma[72,73] delim[73,74] ident[74,75] colon[75,76] colon[76,77] ident[77,93] left-curly-bracket[93,94] ident[94,101] colon[101,102] number[102,103]integer right-curly-bracket[103,104] delim[104,105] ident[105,106] colon[106,107] colon[107,108] ident[108,119] left-curly-bracket[119,120] ident[120,125] colon[125,126] ident[126,129] right-curly-bracket[129,130] delim[130,131] ident[131,132] colon[132,133] colon[133,134] ident[134,145] left-curly-bracket[145,146] ident[146,151] colon[151,152] hash[152,156|153,156] right-curly-bracket[156,157] delim[157,158] ident[158,159] colon[159,160] colon[160,161] ident[161,172] left-curly-bracket[172,173] ident[173,178] colon[178,179] hash[179,183|180,183] right-curly-bracket[183,184] delim[184,185] ident[185,186] colon[186,187] colon[187,188] ident[188,199] left-curly-bracket[199,200] ident[200,205] colon[205,206] hash[206,210|207,210]# right-curly-bracket[210,211] end=211
```

## parses: tree

```
Stylesheet[0,211]
  rules[0]: QualifiedRule[0,52] block[41,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,20] value="-moz-placeholder"
    prelude[5]: Comma[20,21] value=","
    prelude[6]: Delim[21,22] value="."
    prelude[7]: Ident[22,23] value="b"
    prelude[8]: Colon[23,24] value=":"
    prelude[9]: Colon[24,25] value=":"
    prelude[10]: Ident[25,41] value="-moz-placeholder"
    declarations: Declaration[42,51] name="opacity" name[42,49] value[50,51]
      value: Number[50,51] value=1 integer value[50,51]
  rules[1]: QualifiedRule[52,104] block[93,104]
    prelude[0]: Delim[52,53] value="."
    prelude[1]: Ident[53,54] value="c"
    prelude[2]: Colon[54,55] value=":"
    prelude[3]: Colon[55,56] value=":"
    prelude[4]: Ident[56,72] value="-moz-placeholder"
    prelude[5]: Comma[72,73] value=","
    prelude[6]: Delim[73,74] value="."
    prelude[7]: Ident[74,75] value="d"
    prelude[8]: Colon[75,76] value=":"
    prelude[9]: Colon[76,77] value=":"
    prelude[10]: Ident[77,93] value="-moz-placeholder"
    declarations: Declaration[94,103] name="opacity" name[94,101] value[102,103]
      value: Number[102,103] value=0 integer value[102,103]
  rules[2]: QualifiedRule[104,130] block[119,130]
    prelude[0]: Delim[104,105] value="."
    prelude[1]: Ident[105,106] value="a"
    prelude[2]: Colon[106,107] value=":"
    prelude[3]: Colon[107,108] value=":"
    prelude[4]: Ident[108,119] value="placeholder"
    declarations: Declaration[120,129] name="color" name[120,125] value[126,129]
      value: Ident[126,129] value="red"
  rules[3]: QualifiedRule[130,157] block[145,157]
    prelude[0]: Delim[130,131] value="."
    prelude[1]: Ident[131,132] value="b"
    prelude[2]: Colon[132,133] value=":"
    prelude[3]: Colon[133,134] value=":"
    prelude[4]: Ident[134,145] value="placeholder"
    declarations: Declaration[146,156] name="color" name[146,151] value[152,156]
      value: Hash[152,156] value="00f" name[153,156]
  rules[4]: QualifiedRule[157,184] block[172,184]
    prelude[0]: Delim[157,158] value="."
    prelude[1]: Ident[158,159] value="c"
    prelude[2]: Colon[159,160] value=":"
    prelude[3]: Colon[160,161] value=":"
    prelude[4]: Ident[161,172] value="placeholder"
    declarations: Declaration[173,183] name="color" name[173,178] value[179,183]
      value: Hash[179,183] value="0f0" name[180,183]
  rules[5]: QualifiedRule[184,211] block[199,211]
    prelude[0]: Delim[184,185] value="."
    prelude[1]: Ident[185,186] value="d"
    prelude[2]: Colon[186,187] value=":"
    prelude[3]: Colon[187,188] value=":"
    prelude[4]: Ident[188,199] value="placeholder"
    declarations: Declaration[200,210] name="color" name[200,205] value[206,210]
      value: Hash[206,210] value="ff0" id name[207,210]
```

## prints {"mode":"beautify"}: code

```
.a::-moz-placeholder,
.b::-moz-placeholder {
  opacity: 1;
}
.c::-moz-placeholder,
.d::-moz-placeholder {
  opacity: 0;
}
.a::placeholder {
  color: red;
}
.b::placeholder {
  color: #00f;
}
.c::placeholder {
  color: #0f0;
}
.d::placeholder {
  color: #ff0;
}

```

## prints {"mode":"minify"}: code

```
.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.c::-moz-placeholder,.d::-moz-placeholder{opacity:0}.a::placeholder{color:red}.b::placeholder{color:#00f}.c::placeholder{color:#0f0}.d::placeholder{color:#ff0}
```

## prints {"environment":{"browsers":["firefox 120"]},"mode":"minify"}: code

```
.a::placeholder{color:red}.b::placeholder{color:#00f}.c::placeholder{color:#0f0}.d::placeholder{color:#ff0}
```

## prints {"mode":"copy"}: code

```
.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}.c::-moz-placeholder,.d::-moz-placeholder{opacity:0}.a::placeholder{color:red}.b::placeholder{color:#00f}.c::placeholder{color:#0f0}.d::placeholder{color:#ff0}
```
