## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] percentage[30,33|30,32]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,38] at-keyword[38,47|39,47] whitespace[47,48] ident[48,53] whitespace[53,54] left-curly-bracket[54,55] whitespace[55,57] ident[57,63] colon[63,64] whitespace[64,65] string[65,90|66,89] semicolon[90,91] whitespace[91,93] ident[93,101] colon[101,102] whitespace[102,103] ident[103,108] semicolon[108,109] whitespace[109,111] ident[111,124] colon[124,125] whitespace[125,126] dimension[126,130|126,128|128,130]integer semicolon[130,131] whitespace[131,132] right-curly-bracket[132,133] end=133
```

## parses: tree

```
Stylesheet[0,133]
  rules[0]: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="--foo" name[4,9] value[11,15]
      value: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
  rules[1]: QualifiedRule[19,36] block[21,36]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
    declarations: Declaration[23,33] name="--foo" name[23,28] value[30,33]
      value: Percentage[30,33] value=10 integer value[30,32]
  rules[2]: AtRule[38,133] name="property" name[39,47] block[54,133]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Ident[48,53] value="--foo"
    prelude[2]: Whitespace[53,54] value=" "
    declarations[0]: Declaration[57,90] name="syntax" name[57,63] value[65,90]
      value: String[65,90] value="<length> | <percentage>" value[66,89]
    declarations[1]: Declaration[93,108] name="inherits" name[93,101] value[103,108]
      value: Ident[103,108] value="false"
    declarations[2]: Declaration[111,130] name="initial-value" name[111,124] value[126,130]
      value: Dimension[126,130] name="px" value=10 integer name[128,130] value[126,128]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 10px;
}
a {
  --foo: 10%;
}

@property --foo {
  syntax: "<length> | <percentage>";
  inherits: false;
  initial-value: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:10%}@property --foo{syntax:"<length> | <percentage>";inherits:false;initial-value:10px}
```

## prints {"mode":"copy"}: code

```
a { --foo: 10px; }
a { --foo: 10%; }

@property --foo {
	syntax: "<length> | <percentage>";
	inherits: false;
	initial-value: 10px;
}
```
