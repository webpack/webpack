## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] function[23,39|23,38] whitespace[39,42] ident[42,44] whitespace[44,45] ident[45,50] comma[50,51] whitespace[51,54] function[54,58|54,57] number[58,61]integer whitespace[61,62] percentage[62,65|62,64]integer whitespace[65,66] percentage[66,69|66,68]integer whitespace[69,70] delim[70,71] whitespace[71,72] number[72,75]number right-parenthesis[75,76] whitespace[76,79] function[79,83|79,82] percentage[83,89|83,88]number whitespace[89,90] number[90,95]number whitespace[95,96] number[96,102]number whitespace[102,103] delim[103,104] whitespace[104,105] number[105,109]number right-parenthesis[109,110] whitespace[110,112] right-parenthesis[112,113] semicolon[113,114] whitespace[114,115] right-curly-bracket[115,116] end=116
```

## parses: tree

```
Stylesheet[0,116]
  rules: QualifiedRule[0,116] block[2,116]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,113] name="background-image" name[5,21] value[23,113]
      value: Function[23,113] name="linear-gradient" name[23,38]
        value[0]: Whitespace[39,42] value="\n\t\t"
        value[1]: Ident[42,44] value="to"
        value[2]: Whitespace[44,45] value=" "
        value[3]: Ident[45,50] value="right"
        value[4]: Comma[50,51] value=","
        value[5]: Whitespace[51,54] value="\n\t\t"
        value[6]: Function[54,76] name="hwb" name[54,57]
          value[0]: Number[58,61] value=270 integer value[58,61]
          value[1]: Whitespace[61,62] value=" "
          value[2]: Percentage[62,65] value=60 integer value[62,64]
          value[3]: Whitespace[65,66] value=" "
          value[4]: Percentage[66,69] value=70 integer value[66,68]
          value[5]: Whitespace[69,70] value=" "
          value[6]: Delim[70,71] value="/"
          value[7]: Whitespace[71,72] value=" "
          value[8]: Number[72,75] value=0.1 value[72,75]
        value[7]: Whitespace[76,79] value="\n\t\t"
        value[8]: Function[79,110] name="lch" name[79,82]
          value[0]: Percentage[83,89] value=56.29 value[83,88]
          value[1]: Whitespace[89,90] value=" "
          value[2]: Number[90,95] value=19.86 value[90,95]
          value[3]: Whitespace[95,96] value=" "
          value[4]: Number[96,102] value=236.62 value[96,102]
          value[5]: Whitespace[102,103] value=" "
          value[6]: Delim[103,104] value="/"
          value[7]: Whitespace[104,105] value=" "
          value[8]: Number[105,109] value=0.4 value[105,109]
        value[9]: Whitespace[110,112] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(
    to right,
    hwb(270 60% 70% / 0.1) lch(56.29% 19.86 236.62 / 0.4)
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(90deg,hwb(270 60% 70% / .1) lch(56.29% 19.86 236.62 / .4))}
```

## prints {"mode":"copy"}: code

```
a {
	background-image: linear-gradient(
		to right,
		hwb(270 60% 70% / 0.1)
		lch(56.29% 19.86 236.62 / 0.40)
	);
}
```
