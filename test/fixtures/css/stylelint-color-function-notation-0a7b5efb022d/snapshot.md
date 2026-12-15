## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] function[23,39|23,38] whitespace[39,42] ident[42,44] whitespace[44,45] ident[45,50] comma[50,51] whitespace[51,54] function[54,59|54,58] number[59,61]integer comma[61,62] whitespace[62,63] number[63,65]integer comma[65,66] whitespace[66,67] number[67,70]integer comma[70,71] whitespace[71,72] number[72,73]integer right-parenthesis[73,74] comma[74,75] whitespace[75,78] function[78,82|78,81] number[82,85]integer comma[85,86] whitespace[86,87] number[87,90]integer comma[90,91] whitespace[91,92] number[92,95]integer right-parenthesis[95,96] whitespace[96,98] right-parenthesis[98,99] semicolon[99,100] whitespace[100,101] right-curly-bracket[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules: QualifiedRule[0,102] block[2,102]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,99] name="background-image" name[5,21] value[23,99]
      value: Function[23,99] name="linear-gradient" name[23,38]
        value[0]: Whitespace[39,42] value="\n\t\t"
        value[1]: Ident[42,44] value="to"
        value[2]: Whitespace[44,45] value=" "
        value[3]: Ident[45,50] value="right"
        value[4]: Comma[50,51] value=","
        value[5]: Whitespace[51,54] value="\n\t\t"
        value[6]: Function[54,74] name="rgba" name[54,58]
          value[0]: Number[59,61] value=30 integer value[59,61]
          value[1]: Comma[61,62] value=","
          value[2]: Whitespace[62,63] value=" "
          value[3]: Number[63,65] value=75 integer value[63,65]
          value[4]: Comma[65,66] value=","
          value[5]: Whitespace[66,67] value=" "
          value[6]: Number[67,70] value=115 integer value[67,70]
          value[7]: Comma[70,71] value=","
          value[8]: Whitespace[71,72] value=" "
          value[9]: Number[72,73] value=1 integer value[72,73]
        value[7]: Comma[74,75] value=","
        value[8]: Whitespace[75,78] value="\n\t\t"
        value[9]: Function[78,96] name="hsl" name[78,81]
          value[0]: Number[82,85] value=255 integer value[82,85]
          value[1]: Comma[85,86] value=","
          value[2]: Whitespace[86,87] value=" "
          value[3]: Number[87,90] value=255 integer value[87,90]
          value[4]: Comma[90,91] value=","
          value[5]: Whitespace[91,92] value=" "
          value[6]: Number[92,95] value=255 integer value[92,95]
        value[10]: Whitespace[96,98] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(
    to right,
    rgba(30, 75, 115, 1),
    hsl(255, 255, 255)
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(90deg,#1e4b73,hsl(255,255,255))}
```

## prints {"mode":"copy"}: code

```
a {
	background-image: linear-gradient(
		to right,
		rgba(30, 75, 115, 1),
		hsl(255, 255, 255)
	);
}
```
