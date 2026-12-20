## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,22] whitespace[22,23] ident[23,29] whitespace[29,30] delim[30,31] whitespace[31,32] percentage[32,35|32,34]integer whitespace[35,36] percentage[36,39|36,38]integer whitespace[39,40] function[40,56|40,55] function[56,61|56,60] dimension[61,67|61,64|64,67]integer comma[67,68] whitespace[68,69] percentage[69,72|69,71]integer comma[72,73] whitespace[73,74] percentage[74,77|74,76]integer comma[77,78] whitespace[78,79] number[79,82]number right-parenthesis[82,83] comma[83,84] whitespace[84,85] function[85,90|85,89] dimension[90,95|90,92|92,95]integer comma[95,96] whitespace[96,97] percentage[97,100|97,99]integer comma[100,101] whitespace[101,102] percentage[102,105|102,104]integer comma[105,106] whitespace[106,107] number[107,110]number right-parenthesis[110,111] right-parenthesis[111,112] semicolon[112,113] whitespace[113,114] right-curly-bracket[114,115] end=115
```

## parses: tree

```
Stylesheet[0,115]
  rules: QualifiedRule[0,115] block[2,115]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,112] name="background" name[4,14] value[16,112]
      value[0]: Ident[16,22] value="center"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,29] value="center"
      value[3]: Whitespace[29,30] value=" "
      value[4]: Delim[30,31] value="/"
      value[5]: Whitespace[31,32] value=" "
      value[6]: Percentage[32,35] value=50 integer value[32,34]
      value[7]: Whitespace[35,36] value=" "
      value[8]: Percentage[36,39] value=50 integer value[36,38]
      value[9]: Whitespace[39,40] value=" "
      value[10]: Function[40,112] name="linear-gradient" name[40,55]
        value[0]: Function[56,83] name="hsla" name[56,60]
          value[0]: Dimension[61,67] name="deg" value=162 integer name[64,67] value[61,64]
          value[1]: Comma[67,68] value=","
          value[2]: Whitespace[68,69] value=" "
          value[3]: Percentage[69,72] value=51 integer value[69,71]
          value[4]: Comma[72,73] value=","
          value[5]: Whitespace[73,74] value=" "
          value[6]: Percentage[74,77] value=35 integer value[74,76]
          value[7]: Comma[77,78] value=","
          value[8]: Whitespace[78,79] value=" "
          value[9]: Number[79,82] value=0.8 value[79,82]
        value[1]: Comma[83,84] value=","
        value[2]: Whitespace[84,85] value=" "
        value[3]: Function[85,111] name="hsla" name[85,89]
          value[0]: Dimension[90,95] name="deg" value=62 integer name[92,95] value[90,92]
          value[1]: Comma[95,96] value=","
          value[2]: Whitespace[96,97] value=" "
          value[3]: Percentage[97,100] value=51 integer value[97,99]
          value[4]: Comma[100,101] value=","
          value[5]: Whitespace[101,102] value=" "
          value[6]: Percentage[102,105] value=35 integer value[102,104]
          value[7]: Comma[105,106] value=","
          value[8]: Whitespace[106,107] value=" "
          value[9]: Number[107,110] value=0.8 value[107,110]
```

## prints {"mode":"beautify"}: code

```
a {
  background: center center / 50% 50% linear-gradient(hsla(162deg, 51%, 35%, 0.8), hsla(62deg, 51%, 35%, 0.8));
}

```

## prints {"mode":"minify"}: code

```
a{background:center center/50%50%linear-gradient(hsla(162deg,51%,35%,.8),hsla(62deg,51%,35%,.8))}
```

## prints {"mode":"copy"}: code

```
a { background: center center / 50% 50% linear-gradient(hsla(162deg, 51%, 35%, 0.8), hsla(62deg, 51%, 35%, 0.8)); }
```
