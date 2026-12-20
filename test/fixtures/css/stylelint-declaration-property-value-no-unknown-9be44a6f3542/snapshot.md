## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,17] semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,43] at-keyword[43,52|44,52] whitespace[52,53] ident[53,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,62] ident[62,68] colon[68,69] whitespace[69,70] string[70,93|71,92] semicolon[93,94] whitespace[94,96] ident[96,104] colon[104,105] whitespace[105,106] ident[106,111] semicolon[111,112] whitespace[112,114] ident[114,127] colon[127,128] whitespace[128,129] ident[129,132] semicolon[132,133] whitespace[133,134] right-curly-bracket[134,135] end=135
```

## parses: tree

```
Stylesheet[0,135]
  rules[0]: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,17] name="--foo" name[4,9] value[11,17]
      value: Ident[11,17] value="bigger"
  rules[1]: QualifiedRule[21,41] block[23,41]
    prelude[0]: Ident[21,22] value="a"
    prelude[1]: Whitespace[22,23] value=" "
    declarations: Declaration[25,38] name="--foo" name[25,30] value[32,38]
      value: Ident[32,38] value="BIGGER"
  rules[2]: AtRule[43,135] name="property" name[44,52] block[59,135]
    prelude[0]: Whitespace[52,53] value=" "
    prelude[1]: Ident[53,58] value="--foo"
    prelude[2]: Whitespace[58,59] value=" "
    declarations[0]: Declaration[62,93] name="syntax" name[62,68] value[70,93]
      value: String[70,93] value="big | bigger | BIGGER" value[71,92]
    declarations[1]: Declaration[96,111] name="inherits" name[96,104] value[106,111]
      value: Ident[106,111] value="false"
    declarations[2]: Declaration[114,132] name="initial-value" name[114,127] value[129,132]
      value: Ident[129,132] value="big"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: bigger;
}
a {
  --foo: BIGGER;
}

@property --foo {
  syntax: "big | bigger | BIGGER";
  inherits: false;
  initial-value: big;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:BIGGER}@property --foo{syntax:"big | bigger | BIGGER";inherits:false;initial-value:big}
```

## prints {"mode":"copy"}: code

```
a { --foo: bigger; }
a { --foo: BIGGER; }

@property --foo {
	syntax: "big | bigger | BIGGER";
	inherits: false;
	initial-value: big;
}
```
