## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] function[23,39|23,38] whitespace[39,42] ident[42,44] whitespace[44,45] ident[45,50] comma[50,51] whitespace[51,54] function[54,58|54,57] dimension[58,64|58,61|61,64]integer whitespace[64,65] percentage[65,68|65,67]integer whitespace[68,69] percentage[69,72|69,71]integer right-parenthesis[72,73] whitespace[73,76] function[76,80|76,79] percentage[80,86|80,85]number whitespace[86,87] number[87,92]number whitespace[92,93] dimension[93,102|93,99|99,102]number right-parenthesis[102,103] whitespace[103,105] right-parenthesis[105,106] semicolon[106,107] whitespace[107,108] right-curly-bracket[108,109] end=109
```

## parses: tree

```
Stylesheet[0,109]
  rules: QualifiedRule[0,109] block[2,109]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,106] name="background-image" name[5,21] value[23,106]
      value: Function[23,106] name="linear-gradient" name[23,38]
        value[0]: Whitespace[39,42] value="\n\t\t"
        value[1]: Ident[42,44] value="to"
        value[2]: Whitespace[44,45] value=" "
        value[3]: Ident[45,50] value="right"
        value[4]: Comma[50,51] value=","
        value[5]: Whitespace[51,54] value="\n\t\t"
        value[6]: Function[54,73] name="hsl" name[54,57]
          value[0]: Dimension[58,64] name="deg" value=270 integer name[61,64] value[58,61]
          value[1]: Whitespace[64,65] value=" "
          value[2]: Percentage[65,68] value=60 integer value[65,67]
          value[3]: Whitespace[68,69] value=" "
          value[4]: Percentage[69,72] value=70 integer value[69,71]
        value[7]: Whitespace[73,76] value="\n\t\t"
        value[8]: Function[76,103] name="lch" name[76,79]
          value[0]: Percentage[80,86] value=56.29 value[80,85]
          value[1]: Whitespace[86,87] value=" "
          value[2]: Number[87,92] value=19.86 value[87,92]
          value[3]: Whitespace[92,93] value=" "
          value[4]: Dimension[93,102] name="deg" value=236.62 name[99,102] value[93,99]
        value[9]: Whitespace[103,105] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(
    to right,
    hsl(270deg 60% 70%) lch(56.29% 19.86 236.62deg)
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(90deg,hsl(270deg 60% 70%) lch(56.29% 19.86 236.62deg))}
```

## prints {"mode":"copy"}: code

```
a {
	background-image: linear-gradient(
		to right,
		hsl(270deg 60% 70%)
		lch(56.29% 19.86 236.62deg)
	);
}
```
