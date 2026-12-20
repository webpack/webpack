## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] dimension[30,34|30,32|32,34]integer whitespace[34,35] dimension[35,39|35,37|37,39]integer semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] whitespace[42,44] at-keyword[44,53|45,53] whitespace[53,54] ident[54,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,63] ident[63,69] colon[69,70] whitespace[70,71] string[71,82|72,81] semicolon[82,83] whitespace[83,85] ident[85,93] colon[93,94] whitespace[94,95] ident[95,100] semicolon[100,101] whitespace[101,103] ident[103,116] colon[116,117] whitespace[117,118] dimension[118,122|118,120|120,122]integer semicolon[122,123] whitespace[123,124] right-curly-bracket[124,125] end=125
```

## parses: tree

```
Stylesheet[0,125]
  rules[0]: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="--foo" name[4,9] value[11,15]
      value: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
  rules[1]: QualifiedRule[19,42] block[21,42]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
    declarations: Declaration[23,39] name="--foo" name[23,28] value[30,39]
      value[0]: Dimension[30,34] name="px" value=10 integer name[32,34] value[30,32]
      value[1]: Whitespace[34,35] value=" "
      value[2]: Dimension[35,39] name="vh" value=10 integer name[37,39] value[35,37]
  rules[2]: AtRule[44,125] name="property" name[45,53] block[60,125]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: Ident[54,59] value="--foo"
    prelude[2]: Whitespace[59,60] value=" "
    declarations[0]: Declaration[63,82] name="syntax" name[63,69] value[71,82]
      value: String[71,82] value="<length>+" value[72,81]
    declarations[1]: Declaration[85,100] name="inherits" name[85,93] value[95,100]
      value: Ident[95,100] value="false"
    declarations[2]: Declaration[103,122] name="initial-value" name[103,116] value[118,122]
      value: Dimension[118,122] name="px" value=10 integer name[120,122] value[118,120]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 10px;
}
a {
  --foo: 10px 10vh;
}

@property --foo {
  syntax: "<length>+";
  inherits: false;
  initial-value: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:10px 10vh}@property --foo{syntax:"<length>+";inherits:false;initial-value:10px}
```

## prints {"mode":"copy"}: code

```
a { --foo: 10px; }
a { --foo: 10px 10vh; }

@property --foo {
	syntax: "<length>+";
	inherits: false;
	initial-value: 10px;
}
```
