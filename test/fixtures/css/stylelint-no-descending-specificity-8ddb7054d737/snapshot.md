## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] ident[4,5] comma[5,6] whitespace[6,7] ident[7,8] whitespace[8,9] delim[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] ident[37,42] colon[42,43] whitespace[43,44] ident[44,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] whitespace[50,51] ident[51,52] whitespace[52,53] ident[53,54] whitespace[54,55] left-curly-bracket[55,56] whitespace[56,57] ident[57,62] colon[62,63] whitespace[63,64] ident[64,67] semicolon[67,68] whitespace[68,69] right-curly-bracket[69,70] whitespace[70,71] ident[71,72] comma[72,73] whitespace[73,74] ident[74,75] whitespace[75,76] delim[76,77] whitespace[77,78] ident[78,79] comma[79,80] whitespace[80,81] ident[81,82] whitespace[82,83] left-curly-bracket[83,84] whitespace[84,85] ident[85,90] colon[90,91] whitespace[91,92] ident[92,95] semicolon[95,96] whitespace[96,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules[0]: QualifiedRule[0,32] block[17,32]
    prelude[0]: Ident[0,1] value="e"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value=">"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Ident[4,5] value="f"
    prelude[5]: Comma[5,6] value=","
    prelude[6]: Whitespace[6,7] value=" "
    prelude[7]: Ident[7,8] value="b"
    prelude[8]: Whitespace[8,9] value=" "
    prelude[9]: Delim[9,10] value="+"
    prelude[10]: Whitespace[10,11] value=" "
    prelude[11]: Ident[11,12] value="e"
    prelude[12]: Whitespace[12,13] value=" "
    prelude[13]: Delim[13,14] value="+"
    prelude[14]: Whitespace[14,15] value=" "
    prelude[15]: Ident[15,16] value="a"
    prelude[16]: Whitespace[16,17] value=" "
    declarations: Declaration[19,29] name="color" name[19,24] value[26,29]
      value: Ident[26,29] value="red"
  rules[1]: QualifiedRule[33,50] block[35,50]
    prelude[0]: Ident[33,34] value="c"
    prelude[1]: Whitespace[34,35] value=" "
    declarations: Declaration[37,47] name="color" name[37,42] value[44,47]
      value: Ident[44,47] value="red"
  rules[2]: QualifiedRule[51,70] block[55,70]
    prelude[0]: Ident[51,52] value="a"
    prelude[1]: Whitespace[52,53] value=" "
    prelude[2]: Ident[53,54] value="d"
    prelude[3]: Whitespace[54,55] value=" "
    declarations: Declaration[57,67] name="color" name[57,62] value[64,67]
      value: Ident[64,67] value="red"
  rules[3]: QualifiedRule[71,98] block[83,98]
    prelude[0]: Ident[71,72] value="z"
    prelude[1]: Comma[72,73] value=","
    prelude[2]: Whitespace[73,74] value=" "
    prelude[3]: Ident[74,75] value="f"
    prelude[4]: Whitespace[75,76] value=" "
    prelude[5]: Delim[76,77] value="+"
    prelude[6]: Whitespace[77,78] value=" "
    prelude[7]: Ident[78,79] value="a"
    prelude[8]: Comma[79,80] value=","
    prelude[9]: Whitespace[80,81] value=" "
    prelude[10]: Ident[81,82] value="y"
    prelude[11]: Whitespace[82,83] value=" "
    declarations: Declaration[85,95] name="color" name[85,90] value[92,95]
      value: Ident[92,95] value="red"
```

## prints {"mode":"beautify"}: code

```
e > f,
b + e + a {
  color: red;
}
c {
  color: red;
}
a d {
  color: red;
}
z,
f + a,
y {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a d,b+e+a,c,e>f,f+a,y,z{color:red}
```

## prints {"mode":"copy"}: code

```
e > f, b + e + a { color: red; } c { color: red; } a d { color: red; } z, f + a, y { color: red; }
```
