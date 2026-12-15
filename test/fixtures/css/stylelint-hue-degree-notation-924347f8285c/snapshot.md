## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] function[23,39|23,38] whitespace[39,42] ident[42,44] whitespace[44,45] ident[45,50] comma[50,51] whitespace[51,54] function[54,58|54,57] number[58,61]integer whitespace[61,62] percentage[62,65|62,64]integer whitespace[65,66] percentage[66,69|66,68]integer right-parenthesis[69,70] whitespace[70,73] function[73,77|73,76] percentage[77,83|77,82]number whitespace[83,84] number[84,89]number whitespace[89,90] number[90,96]number right-parenthesis[96,97] whitespace[97,99] right-parenthesis[99,100] semicolon[100,101] whitespace[101,102] right-curly-bracket[102,103] end=103
```

## parses: tree

```
Stylesheet[0,103]
  rules: QualifiedRule[0,103] block[2,103]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,100] name="background-image" name[5,21] value[23,100]
      value: Function[23,100] name="linear-gradient" name[23,38]
        value[0]: Whitespace[39,42] value="\n\t\t"
        value[1]: Ident[42,44] value="to"
        value[2]: Whitespace[44,45] value=" "
        value[3]: Ident[45,50] value="right"
        value[4]: Comma[50,51] value=","
        value[5]: Whitespace[51,54] value="\n\t\t"
        value[6]: Function[54,70] name="hsl" name[54,57]
          value[0]: Number[58,61] value=270 integer value[58,61]
          value[1]: Whitespace[61,62] value=" "
          value[2]: Percentage[62,65] value=60 integer value[62,64]
          value[3]: Whitespace[65,66] value=" "
          value[4]: Percentage[66,69] value=70 integer value[66,68]
        value[7]: Whitespace[70,73] value="\n\t\t"
        value[8]: Function[73,97] name="lch" name[73,76]
          value[0]: Percentage[77,83] value=56.29 value[77,82]
          value[1]: Whitespace[83,84] value=" "
          value[2]: Number[84,89] value=19.86 value[84,89]
          value[3]: Whitespace[89,90] value=" "
          value[4]: Number[90,96] value=236.62 value[90,96]
        value[9]: Whitespace[97,99] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(
    to right,
    hsl(270 60% 70%) lch(56.29% 19.86 236.62)
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(90deg,hsl(270 60% 70%) lch(56.29% 19.86 236.62))}
```

## prints {"mode":"copy"}: code

```
a {
	background-image: linear-gradient(
		to right,
		hsl(270 60% 70%)
		lch(56.29% 19.86 236.62)
	);
}
```
