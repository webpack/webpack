## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] function[23,39|23,38] whitespace[39,42] ident[42,44] whitespace[44,45] ident[45,50] comma[50,51] whitespace[51,54] function[54,58|54,57] number[58,66]number whitespace[66,67] number[67,74]number whitespace[74,75] number[75,82]number right-parenthesis[82,83] semicolon[83,84] whitespace[84,87] function[87,91|87,90] number[91,97]number whitespace[97,98] number[98,103]number whitespace[103,104] number[104,110]number right-parenthesis[110,111] whitespace[111,113] right-parenthesis[113,114] semicolon[114,115] whitespace[115,116] right-curly-bracket[116,117] end=117
```

## parses: tree

```
Stylesheet[0,117]
  rules: QualifiedRule[0,117] block[2,117]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,114] name="background-image" name[5,21] value[23,114]
      value: Function[23,114] name="linear-gradient" name[23,38]
        value[0]: Whitespace[39,42] value="\n\t\t"
        value[1]: Ident[42,44] value="to"
        value[2]: Whitespace[44,45] value=" "
        value[3]: Ident[45,50] value="right"
        value[4]: Comma[50,51] value=","
        value[5]: Whitespace[51,54] value="\n\t\t"
        value[6]: Function[54,83] name="lab" name[54,57]
          value[0]: Number[58,66] value=0.292345 value[58,66]
          value[1]: Whitespace[66,67] value=" "
          value[2]: Number[67,74] value=39.3825 value[67,74]
          value[3]: Whitespace[74,75] value=" "
          value[4]: Number[75,82] value=20.0664 value[75,82]
        value[7]: Semicolon[83,84] value=";"
        value[8]: Whitespace[84,87] value="\n\t\t"
        value[9]: Function[87,111] name="lch" name[87,90]
          value[0]: Number[91,97] value=0.5629 value[91,97]
          value[1]: Whitespace[97,98] value=" "
          value[2]: Number[98,103] value=19.86 value[98,103]
          value[3]: Whitespace[103,104] value=" "
          value[4]: Number[104,110] value=236.62 value[104,110]
        value[10]: Whitespace[111,113] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(
    to right,
    lab(0.292345 39.3825 20.0664); lch(0.5629 19.86 236.62)
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(90deg,lab(.292345 39.3825 20.0664);lch(.5629 19.86 236.62))}
```

## prints {"mode":"copy"}: code

```
a {
	background-image: linear-gradient(
		to right,
		lab(0.292345 39.3825 20.0664);
		lch(0.5629 19.86 236.62)
	);
}
```
