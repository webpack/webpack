## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,38|22,37] function[38,43|38,42] dimension[43,49|43,46|46,49]integer comma[49,50] whitespace[50,51] percentage[51,54|51,53]integer comma[54,55] whitespace[55,56] percentage[56,59|56,58]integer comma[59,60] whitespace[60,61] number[61,64]number right-parenthesis[64,65] comma[65,66] whitespace[66,67] function[67,72|67,71] dimension[72,77|72,74|74,77]integer comma[77,78] whitespace[78,79] percentage[79,82|79,81]integer comma[82,83] whitespace[83,84] percentage[84,87|84,86]integer comma[87,88] whitespace[88,89] number[89,92]number right-parenthesis[92,93] right-parenthesis[93,94] semicolon[94,95] whitespace[95,96] right-curly-bracket[96,97] end=97
```

## parses: tree

```
Stylesheet[0,97]
  rules: QualifiedRule[0,97] block[2,97]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,94] name="background-image" name[4,20] value[22,94]
      value: Function[22,94] name="linear-gradient" name[22,37]
        value[0]: Function[38,65] name="hsla" name[38,42]
          value[0]: Dimension[43,49] name="deg" value=162 integer name[46,49] value[43,46]
          value[1]: Comma[49,50] value=","
          value[2]: Whitespace[50,51] value=" "
          value[3]: Percentage[51,54] value=51 integer value[51,53]
          value[4]: Comma[54,55] value=","
          value[5]: Whitespace[55,56] value=" "
          value[6]: Percentage[56,59] value=35 integer value[56,58]
          value[7]: Comma[59,60] value=","
          value[8]: Whitespace[60,61] value=" "
          value[9]: Number[61,64] value=0.8 value[61,64]
        value[1]: Comma[65,66] value=","
        value[2]: Whitespace[66,67] value=" "
        value[3]: Function[67,93] name="hsla" name[67,71]
          value[0]: Dimension[72,77] name="deg" value=62 integer name[74,77] value[72,74]
          value[1]: Comma[77,78] value=","
          value[2]: Whitespace[78,79] value=" "
          value[3]: Percentage[79,82] value=51 integer value[79,81]
          value[4]: Comma[82,83] value=","
          value[5]: Whitespace[83,84] value=" "
          value[6]: Percentage[84,87] value=35 integer value[84,86]
          value[7]: Comma[87,88] value=","
          value[8]: Whitespace[88,89] value=" "
          value[9]: Number[89,92] value=0.8 value[89,92]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(
    hsla(162deg, 51%, 35%, 0.8),
    hsla(62deg, 51%, 35%, 0.8)
  );
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(hsla(162deg,51%,35%,.8),hsla(62deg,51%,35%,.8))}
```

## prints {"mode":"copy"}: code

```
a { background-image: linear-gradient(hsla(162deg, 51%, 35%, 0.8), hsla(62deg, 51%, 35%, 0.8)); }
```
