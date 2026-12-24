## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] delim[6,7] string[7,10|8,9] whitespace[10,11] ident[11,12] right-square-bracket[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] left-square-bracket[31,32] ident[32,36] delim[36,37] comment[37,49|39,47|37,39]/* right-square-bracket[49,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,54] ident[54,65] colon[65,66] whitespace[66,67] ident[67,71] whitespace[71,72] comment[72,82|74,80|72,74]/* semicolon[82,83] whitespace[83,85] ident[85,90] colon[90,91] whitespace[91,92] ident[92,96] semicolon[96,97] whitespace[97,98] right-curly-bracket[98,99] whitespace[99,100] at-keyword[100,106|101,106] whitespace[106,107] ident[107,113] whitespace[113,114] left-curly-bracket[114,115] whitespace[115,117] ident[117,118] whitespace[118,119] left-curly-bracket[119,120] whitespace[120,123] ident[123,128] colon[128,129] whitespace[129,130] ident[130,135] semicolon[135,136] whitespace[136,138] right-curly-bracket[138,139] whitespace[139,141] ident[141,142] whitespace[142,143] left-curly-bracket[143,144] whitespace[144,147] ident[147,151] colon[151,152] whitespace[152,153] dimension[153,156|153,154|154,156]integer whitespace[156,157] string[157,172|158,171] comma[172,173] whitespace[173,174] ident[174,179] semicolon[179,180] whitespace[180,182] right-curly-bracket[182,183] whitespace[183,185] ident[185,186] whitespace[186,187] left-curly-bracket[187,188] whitespace[188,191] delim[191,192] number[192,193]integer whitespace[193,194] comment[194,204|196,202|194,196]/* semicolon[204,205] whitespace[205,208] ident[208,214] colon[214,215] whitespace[215,216] number[216,217]integer semicolon[217,218] whitespace[218,220] right-curly-bracket[220,221] whitespace[221,222] right-curly-bracket[222,223] whitespace[223,224] end=224
```

## parses: tree

```
Stylesheet[0,224]
  rules[0]: QualifiedRule[0,30] block[14,30]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,6] value="title"
      value[1]: Delim[6,7] value="="
      value[2]: String[7,10] value="b" value[8,9]
      value[3]: Whitespace[10,11] value=" "
      value[4]: Ident[11,12] value="i"
    prelude[1]: Whitespace[13,14] value=" "
    declarations: Declaration[17,27] name="color" name[17,22] value[24,27]
      value: Ident[24,27] value="red"
  rules[1]: QualifiedRule[31,99] block[51,99]
    prelude[0]: SimpleBlock[31,50] value="["
      value[0]: Ident[32,36] value="href"
      value[1]: Delim[36,37] value="$"
    prelude[1]: Whitespace[50,51] value=" "
    declarations[0]: Declaration[54,82] name="font-weight" name[54,65] value[67,71]
      value: Ident[67,71] value="bold"
    declarations[1]: Declaration[85,96] name="color" name[85,90] value[92,96]
      value: Ident[92,96] value="blue"
  rules[2]: AtRule[100,223] name="media" name[101,106] block[114,223]
    prelude[0]: Whitespace[106,107] value=" "
    prelude[1]: Ident[107,113] value="screen"
    prelude[2]: Whitespace[113,114] value=" "
    rules[0]: QualifiedRule[117,139] block[119,139]
      prelude[0]: Ident[117,118] value="a"
      prelude[1]: Whitespace[118,119] value=" "
      declarations: Declaration[123,135] name="color" name[123,128] value[130,135]
        value: Ident[130,135] value="green"
    rules[1]: QualifiedRule[141,183] block[143,183]
      prelude[0]: Ident[141,142] value="b"
      prelude[1]: Whitespace[142,143] value=" "
      declarations: Declaration[147,179] name="font" name[147,151] value[153,179]
        value[0]: Dimension[153,156] name="px" value=1 integer name[154,156] value[153,154]
        value[1]: Whitespace[156,157] value=" "
        value[2]: String[157,172] value="Sample Gothic" value[158,171]
        value[3]: Comma[172,173] value=","
        value[4]: Whitespace[173,174] value=" "
        value[5]: Ident[174,179] value="serif"
    rules[2]: QualifiedRule[185,221] block[187,221]
      prelude[0]: Ident[185,186] value="i"
      prelude[1]: Whitespace[186,187] value=" "
      declarations: Declaration[208,217] name="margin" name[208,214] value[216,217]
        value: Number[216,217] value=0 integer value[216,217]
```

## parses: errors

```
warning[204,205]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
[title="b" i] {
  color: red;
}
[href$/* suffix */] {
  font-weight: bold /* gone */;
  color: blue;
}
@media screen {
  a {
    color: green;
  }
  b {
    font:
      1px "Sample Gothic",
      serif;
  }
  i {
    *1 /* kept */;
    margin: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
[title=b i]{color:red}[href$]{color:blue;font-weight:700}@media screen{a{color:green}b{font:1px Sample Gothic,serif}i{*1 /* kept */;margin:0}}
```

## prints {"mode":"copy"}: code

```
[title="b" i] {
	color: red;
}
[href$/* suffix */] {
	font-weight: bold /* gone */;
	color: blue;
}
@media screen {
	a {
		color: green;
	}
	b {
		font: 1px "Sample Gothic", serif;
	}
	i {
		*1 /* kept */;
		margin: 0;
	}
}

```
