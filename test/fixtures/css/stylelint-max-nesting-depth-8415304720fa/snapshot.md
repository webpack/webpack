## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] semicolon[15,16] whitespace[16,18] delim[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,44] ident[44,49] colon[49,50] whitespace[50,51] ident[51,55] semicolon[55,56] whitespace[56,59] delim[59,60] whitespace[60,61] left-curly-bracket[61,62] whitespace[62,63] ident[63,68] colon[68,69] whitespace[69,70] ident[70,75] semicolon[75,76] whitespace[76,77] right-curly-bracket[77,78] whitespace[78,81] delim[81,82] comma[82,83] whitespace[83,84] delim[84,85] colon[85,86] ident[86,91] whitespace[91,92] left-curly-bracket[92,93] whitespace[93,94] ident[94,99] colon[99,100] whitespace[100,101] ident[101,107] semicolon[107,108] whitespace[108,109] right-curly-bracket[109,110] whitespace[110,112] right-curly-bracket[112,113] whitespace[113,114] right-curly-bracket[114,115] end=115
```

## parses: tree

```
Stylesheet[0,115]
  rules: QualifiedRule[0,115] block[2,115]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,15] name="color" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
    rules[0]: QualifiedRule[18,36] block[20,36]
      prelude[0]: Delim[18,19] value="&"
      prelude[1]: Whitespace[19,20] value=" "
      declarations: Declaration[22,33] name="color" name[22,27] value[29,33]
        value: Ident[29,33] value="blue"
    rules[1]: QualifiedRule[38,113] block[40,113]
      prelude[0]: Ident[38,39] value="b"
      prelude[1]: Whitespace[39,40] value=" "
      declarations: Declaration[44,55] name="color" name[44,49] value[51,55]
        value: Ident[51,55] value="gray"
      rules[0]: QualifiedRule[59,78] block[61,78]
        prelude[0]: Delim[59,60] value="&"
        prelude[1]: Whitespace[60,61] value=" "
        declarations: Declaration[63,75] name="color" name[63,68] value[70,75]
          value: Ident[70,75] value="white"
      rules[1]: QualifiedRule[81,110] block[92,110]
        prelude[0]: Delim[81,82] value="&"
        prelude[1]: Comma[82,83] value=","
        prelude[2]: Whitespace[83,84] value=" "
        prelude[3]: Delim[84,85] value="&"
        prelude[4]: Colon[85,86] value=":"
        prelude[5]: Ident[86,91] value="hover"
        prelude[6]: Whitespace[91,92] value=" "
        declarations: Declaration[94,107] name="color" name[94,99] value[101,107]
          value: Ident[101,107] value="purple"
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
    &,
    &:hover {
      color: purple;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;&{color:blue}b{color:gray;&{color:#fff}&,&:hover{color:purple}}}
```

## prints {"mode":"copy"}: code

```
a {
	color: red;
	& { color: blue; }
	b {
		color: gray;
		& { color: white; }
		&, &:hover { color: purple; }
	}
}
```
