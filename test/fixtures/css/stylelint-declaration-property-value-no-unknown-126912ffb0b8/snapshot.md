## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,27] colon[27,28] whitespace[28,29] dimension[29,33|29,31|31,33]integer whitespace[33,34] dimension[34,38|34,36|36,38]integer semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,43] at-keyword[43,52|44,52] whitespace[52,53] ident[53,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,62] ident[62,68] colon[68,69] whitespace[69,70] string[70,73|71,72] semicolon[73,74] whitespace[74,76] ident[76,84] colon[84,85] whitespace[85,86] ident[86,91] semicolon[91,92] whitespace[92,94] ident[94,107] colon[107,108] whitespace[108,109] dimension[109,113|109,111|111,113]integer semicolon[113,114] whitespace[114,115] right-curly-bracket[115,116] end=116
```

## parses: tree

```
Stylesheet[0,116]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[18,41] block[20,41]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
    declarations: Declaration[22,38] name="--foo" name[22,27] value[29,38]
      value[0]: Dimension[29,33] name="px" value=10 integer name[31,33] value[29,31]
      value[1]: Whitespace[33,34] value=" "
      value[2]: Dimension[34,38] name="vh" value=10 integer name[36,38] value[34,36]
  rules[2]: AtRule[43,116] name="property" name[44,52] block[59,116]
    prelude[0]: Whitespace[52,53] value=" "
    prelude[1]: Ident[53,58] value="--foo"
    prelude[2]: Whitespace[58,59] value=" "
    declarations[0]: Declaration[62,73] name="syntax" name[62,68] value[70,73]
      value: String[70,73] value="*" value[71,72]
    declarations[1]: Declaration[76,91] name="inherits" name[76,84] value[86,91]
      value: Ident[86,91] value="false"
    declarations[2]: Declaration[94,113] name="initial-value" name[94,107] value[109,113]
      value: Dimension[109,113] name="px" value=10 integer name[111,113] value[109,111]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: red;
}
a {
  --foo: 10px 10vh;
}

@property --foo {
  syntax: "*";
  inherits: false;
  initial-value: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:10px 10vh}@property --foo{syntax:"*";inherits:false;initial-value:10px}
```

## prints {"mode":"copy"}: code

```
a { --foo: red; }
a { --foo: 10px 10vh; }

@property --foo {
	syntax: "*";
	inherits: false;
	initial-value: 10px;
}
```
