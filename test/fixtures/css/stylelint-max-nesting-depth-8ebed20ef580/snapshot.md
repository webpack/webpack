## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,18] delim[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,44] ident[44,49] colon[49,50] whitespace[50,51] ident[51,55] semicolon[55,56] whitespace[56,59] delim[59,60] whitespace[60,61] left-curly-bracket[61,62] whitespace[62,63] ident[63,68] colon[68,69] whitespace[69,70] ident[70,75] semicolon[75,76] whitespace[76,77] right-curly-bracket[77,78] whitespace[78,81] delim[81,82] colon[82,83] ident[83,88] whitespace[88,89] left-curly-bracket[89,90] whitespace[90,91] ident[91,96] colon[96,97] whitespace[97,98] ident[98,104] semicolon[104,105] whitespace[105,106] right-curly-bracket[106,107] whitespace[107,110] delim[110,111] comma[111,112] whitespace[112,113] delim[113,114] colon[114,115] ident[115,120] whitespace[120,121] left-curly-bracket[121,122] whitespace[122,123] ident[123,128] colon[128,129] whitespace[129,130] ident[130,136] semicolon[136,137] whitespace[137,138] right-curly-bracket[138,139] whitespace[139,141] right-curly-bracket[141,142] whitespace[142,143] right-curly-bracket[143,144] end=144
```

## parses: tree

```
Stylesheet[0,144]
  rules: QualifiedRule[0,144] block[2,144]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,15] name="color" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
    rules[0]: QualifiedRule[18,36] block[20,36]
      prelude[0]: Delim[18,19] value="&"
      prelude[1]: Whitespace[19,20] value=" "
      declarations: Declaration[22,33] name="color" name[22,27] value[29,33]
        value: Ident[29,33] value="blue"
    rules[1]: QualifiedRule[38,142] block[40,142]
      prelude[0]: Ident[38,39] value="b"
      prelude[1]: Whitespace[39,40] value=" "
      declarations: Declaration[44,55] name="color" name[44,49] value[51,55]
        value: Ident[51,55] value="gray"
      rules[0]: QualifiedRule[59,78] block[61,78]
        prelude[0]: Delim[59,60] value="&"
        prelude[1]: Whitespace[60,61] value=" "
        declarations: Declaration[63,75] name="color" name[63,68] value[70,75]
          value: Ident[70,75] value="white"
      rules[1]: QualifiedRule[81,107] block[89,107]
        prelude[0]: Delim[81,82] value="&"
        prelude[1]: Colon[82,83] value=":"
        prelude[2]: Ident[83,88] value="hover"
        prelude[3]: Whitespace[88,89] value=" "
        declarations: Declaration[91,104] name="color" name[91,96] value[98,104]
          value: Ident[98,104] value="orange"
      rules[2]: QualifiedRule[110,139] block[121,139]
        prelude[0]: Delim[110,111] value="&"
        prelude[1]: Comma[111,112] value=","
        prelude[2]: Whitespace[112,113] value=" "
        prelude[3]: Delim[113,114] value="&"
        prelude[4]: Colon[114,115] value=":"
        prelude[5]: Ident[115,120] value="hover"
        prelude[6]: Whitespace[120,121] value=" "
        declarations: Declaration[123,136] name="color" name[123,128] value[130,136]
          value: Ident[130,136] value="purple"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  & {
    color: blue;
  }
  b {
    color: gray;
    & {
      color: white;
    }
    &:hover {
      color: orange;
    }
    &,
    &:hover {
      color: purple;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;&{color:blue}b{color:gray;&{color:#fff}&:hover{color:orange}&,&:hover{color:purple}}}
```

## prints {"mode":"copy"}: code

```
a {
	color: red;
	& { color: blue; }
	b {
		color: gray;
		& { color: white; }
		&:hover { color: orange; }
		&, &:hover { color: purple; }
	}
}
```
