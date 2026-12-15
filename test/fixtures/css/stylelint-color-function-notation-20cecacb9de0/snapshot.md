## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] function[23,39|23,38] whitespace[39,42] ident[42,44] whitespace[44,45] ident[45,50] comma[50,51] whitespace[51,54] function[54,58|54,57] number[58,60]integer whitespace[60,61] number[61,63]integer whitespace[63,64] number[64,67]integer whitespace[67,68] delim[68,69] whitespace[69,70] number[70,71]integer right-parenthesis[71,72] comma[72,73] whitespace[73,76] function[76,80|76,79] number[80,83]integer whitespace[83,84] number[84,87]integer whitespace[87,88] number[88,91]integer right-parenthesis[91,92] whitespace[92,94] right-parenthesis[94,95] semicolon[95,96] whitespace[96,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules: QualifiedRule[0,98] block[2,98]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,95] name="background-image" name[5,21] value[23,95]
      value: Function[23,95] name="linear-gradient" name[23,38]
        value[0]: Whitespace[39,42] value="\n\t\t"
        value[1]: Ident[42,44] value="to"
        value[2]: Whitespace[44,45] value=" "
        value[3]: Ident[45,50] value="right"
        value[4]: Comma[50,51] value=","
        value[5]: Whitespace[51,54] value="\n\t\t"
        value[6]: Function[54,72] name="rgb" name[54,57]
          value[0]: Number[58,60] value=30 integer value[58,60]
          value[1]: Whitespace[60,61] value=" "
          value[2]: Number[61,63] value=75 integer value[61,63]
          value[3]: Whitespace[63,64] value=" "
          value[4]: Number[64,67] value=115 integer value[64,67]
          value[5]: Whitespace[67,68] value=" "
          value[6]: Delim[68,69] value="/"
          value[7]: Whitespace[69,70] value=" "
          value[8]: Number[70,71] value=1 integer value[70,71]
        value[7]: Comma[72,73] value=","
        value[8]: Whitespace[73,76] value="\n\t\t"
        value[9]: Function[76,92] name="hsl" name[76,79]
          value[0]: Number[80,83] value=255 integer value[80,83]
          value[1]: Whitespace[83,84] value=" "
          value[2]: Number[84,87] value=255 integer value[84,87]
          value[3]: Whitespace[87,88] value=" "
          value[4]: Number[88,91] value=255 integer value[88,91]
        value[10]: Whitespace[92,94] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(
    to right,
    rgb(30 75 115 / 1),
    hsl(255 255 255)
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(90deg,#1e4b73,hsl(255 255 255))}
```

## prints {"mode":"copy"}: code

```
a {
	background-image: linear-gradient(
		to right,
		rgb(30 75 115 / 1),
		hsl(255 255 255)
	);
}
```
