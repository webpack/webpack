## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,22] whitespace[22,23] ident[23,29] whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,36|32,34|34,36]integer whitespace[36,37] percentage[37,40|37,39]integer whitespace[40,41] function[41,57|41,56] function[57,62|57,61] dimension[62,68|62,65|65,68]integer comma[68,69] whitespace[69,70] percentage[70,73|70,72]integer comma[73,74] whitespace[74,75] percentage[75,78|75,77]integer comma[78,79] whitespace[79,80] number[80,83]number right-parenthesis[83,84] comma[84,85] whitespace[85,86] function[86,91|86,90] dimension[91,96|91,93|93,96]integer comma[96,97] whitespace[97,98] percentage[98,101|98,100]integer comma[101,102] whitespace[102,103] percentage[103,106|103,105]integer comma[106,107] whitespace[107,108] number[108,111]number right-parenthesis[111,112] right-parenthesis[112,113] semicolon[113,114] whitespace[114,115] right-curly-bracket[115,116] end=116
```

## parses: tree

```
Stylesheet[0,116]
  rules: QualifiedRule[0,116] block[2,116]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,113] name="background" name[4,14] value[16,113]
      value[0]: Ident[16,22] value="center"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,29] value="center"
      value[3]: Whitespace[29,30] value=" "
      value[4]: Delim[30,31] value="/"
      value[5]: Whitespace[31,32] value=" "
      value[6]: Dimension[32,36] name="px" value=50 integer name[34,36] value[32,34]
      value[7]: Whitespace[36,37] value=" "
      value[8]: Percentage[37,40] value=10 integer value[37,39]
      value[9]: Whitespace[40,41] value=" "
      value[10]: Function[41,113] name="linear-gradient" name[41,56]
        value[0]: Function[57,84] name="hsla" name[57,61]
          value[0]: Dimension[62,68] name="deg" value=162 integer name[65,68] value[62,65]
          value[1]: Comma[68,69] value=","
          value[2]: Whitespace[69,70] value=" "
          value[3]: Percentage[70,73] value=51 integer value[70,72]
          value[4]: Comma[73,74] value=","
          value[5]: Whitespace[74,75] value=" "
          value[6]: Percentage[75,78] value=35 integer value[75,77]
          value[7]: Comma[78,79] value=","
          value[8]: Whitespace[79,80] value=" "
          value[9]: Number[80,83] value=0.8 value[80,83]
        value[1]: Comma[84,85] value=","
        value[2]: Whitespace[85,86] value=" "
        value[3]: Function[86,112] name="hsla" name[86,90]
          value[0]: Dimension[91,96] name="deg" value=62 integer name[93,96] value[91,93]
          value[1]: Comma[96,97] value=","
          value[2]: Whitespace[97,98] value=" "
          value[3]: Percentage[98,101] value=51 integer value[98,100]
          value[4]: Comma[101,102] value=","
          value[5]: Whitespace[102,103] value=" "
          value[6]: Percentage[103,106] value=35 integer value[103,105]
          value[7]: Comma[106,107] value=","
          value[8]: Whitespace[107,108] value=" "
          value[9]: Number[108,111] value=0.8 value[108,111]
```

## prints {"mode":"beautify"}: code

```
a {
  background: center center / 50px 10% linear-gradient(hsla(162deg, 51%, 35%, 0.8), hsla(62deg, 51%, 35%, 0.8));
}

```

## prints {"mode":"minify"}: code

```
a{background:center center/50px 10%linear-gradient(hsla(162deg,51%,35%,.8),hsla(62deg,51%,35%,.8))}
```

## prints {"mode":"copy"}: code

```
a { background: center center / 50px 10% linear-gradient(hsla(162deg, 51%, 35%, 0.8), hsla(62deg, 51%, 35%, 0.8)); }
```
