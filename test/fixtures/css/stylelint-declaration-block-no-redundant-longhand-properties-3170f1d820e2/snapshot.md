## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,27] colon[27,28] whitespace[28,29] ident[29,33] semicolon[33,34] whitespace[34,36] ident[36,57] colon[57,58] whitespace[58,59] ident[59,63] semicolon[63,64] whitespace[64,66] ident[66,83] colon[83,84] whitespace[84,85] ident[85,89] semicolon[89,90] whitespace[90,92] ident[92,112] colon[112,113] whitespace[113,114] ident[114,118] semicolon[118,119] whitespace[119,121] ident[121,144] colon[144,145] whitespace[145,146] ident[146,150] semicolon[150,151] whitespace[151,153] ident[153,176] colon[176,177] whitespace[177,178] ident[178,182] semicolon[182,183] whitespace[183,185] ident[185,203] colon[203,204] whitespace[204,205] ident[205,209] semicolon[209,210] whitespace[210,211] right-curly-bracket[211,212] end=212
```

## parses: tree

```
Stylesheet[0,212]
  rules: QualifiedRule[0,212] block[2,212]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,33] name="font-variant-ligatures" name[5,27] value[29,33]
      value: Ident[29,33] value="foo1"
    declarations[1]: Declaration[36,63] name="font-variant-position" name[36,57] value[59,63]
      value: Ident[59,63] value="foo2"
    declarations[2]: Declaration[66,89] name="font-variant-caps" name[66,83] value[85,89]
      value: Ident[85,89] value="foo3"
    declarations[3]: Declaration[92,118] name="font-variant-numeric" name[92,112] value[114,118]
      value: Ident[114,118] value="foo4"
    declarations[4]: Declaration[121,150] name="font-variant-alternates" name[121,144] value[146,150]
      value: Ident[146,150] value="foo5"
    declarations[5]: Declaration[153,182] name="font-variant-east-asian" name[153,176] value[178,182]
      value: Ident[178,182] value="foo6"
    declarations[6]: Declaration[185,209] name="font-variant-emoji" name[185,203] value[205,209]
      value: Ident[205,209] value="foo7"
```

## prints {"mode":"beautify"}: code

```
a {
  font-variant-ligatures: foo1;
  font-variant-position: foo2;
  font-variant-caps: foo3;
  font-variant-numeric: foo4;
  font-variant-alternates: foo5;
  font-variant-east-asian: foo6;
  font-variant-emoji: foo7;
}

```

## prints {"mode":"minify"}: code

```
a{font-variant-ligatures:foo1;font-variant-position:foo2;font-variant-caps:foo3;font-variant-numeric:foo4;font-variant-alternates:foo5;font-variant-east-asian:foo6;font-variant-emoji:foo7}
```

## prints {"mode":"copy"}: code

```
a {
	font-variant-ligatures: foo1;
	font-variant-position: foo2;
	font-variant-caps: foo3;
	font-variant-numeric: foo4;
	font-variant-alternates: foo5;
	font-variant-east-asian: foo6;
	font-variant-emoji: foo7;
}
```
