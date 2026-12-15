## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,32|16,31] dimension[32,37|32,33|33,37]integer comma[37,38] whitespace[38,39] function[39,44|39,43] number[44,45]integer comma[45,46] whitespace[46,47] number[47,49]integer comma[49,50] whitespace[50,51] number[51,53]integer comma[53,54] whitespace[54,55] number[55,59]number right-parenthesis[59,60] whitespace[60,61] percentage[61,63|61,62]integer comma[63,64] whitespace[64,65] function[65,70|65,69] number[70,71]integer comma[71,72] whitespace[72,73] number[73,75]integer comma[75,76] whitespace[76,77] number[77,79]integer comma[79,80] whitespace[80,81] number[81,82]integer right-parenthesis[82,83] whitespace[83,84] percentage[84,87|84,86]integer right-parenthesis[87,88] whitespace[88,89] hash[89,93|90,93]# semicolon[93,94] whitespace[94,95] right-curly-bracket[95,96] end=96
```

## parses: tree

```
Stylesheet[0,96]
  rules: QualifiedRule[0,96] block[2,96]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,93] name="background" name[4,14] value[16,93]
      value[0]: Function[16,88] name="linear-gradient" name[16,31]
        value[0]: Dimension[32,37] name="grad" value=0 integer name[33,37] value[32,33]
        value[1]: Comma[37,38] value=","
        value[2]: Whitespace[38,39] value=" "
        value[3]: Function[39,60] name="rgba" name[39,43]
          value[0]: Number[44,45] value=7 integer value[44,45]
          value[1]: Comma[45,46] value=","
          value[2]: Whitespace[46,47] value=" "
          value[3]: Number[47,49] value=29 integer value[47,49]
          value[4]: Comma[49,50] value=","
          value[5]: Whitespace[50,51] value=" "
          value[6]: Number[51,53] value=73 integer value[51,53]
          value[7]: Comma[53,54] value=","
          value[8]: Whitespace[54,55] value=" "
          value[9]: Number[55,59] value=0.12 value[55,59]
        value[4]: Whitespace[60,61] value=" "
        value[5]: Percentage[61,63] value=0 integer value[61,62]
        value[6]: Comma[63,64] value=","
        value[7]: Whitespace[64,65] value=" "
        value[8]: Function[65,83] name="rgba" name[65,69]
          value[0]: Number[70,71] value=7 integer value[70,71]
          value[1]: Comma[71,72] value=","
          value[2]: Whitespace[72,73] value=" "
          value[3]: Number[73,75] value=29 integer value[73,75]
          value[4]: Comma[75,76] value=","
          value[5]: Whitespace[76,77] value=" "
          value[6]: Number[77,79] value=73 integer value[77,79]
          value[7]: Comma[79,80] value=","
          value[8]: Whitespace[80,81] value=" "
          value[9]: Number[81,82] value=0 integer value[81,82]
        value[9]: Whitespace[83,84] value=" "
        value[10]: Percentage[84,87] value=80 integer value[84,86]
      value[1]: Whitespace[88,89] value=" "
      value[2]: Hash[89,93] value="fff" id name[90,93]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(
      0grad,
      rgba(7, 29, 73, 0.12) 0%,
      rgba(7, 29, 73, 0) 80%
    )
    #fff;
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(0grad,#071d491f 0%,#071d4900 80%)#fff}
```

## prints {"mode":"copy"}: code

```
a { background: linear-gradient(0grad, rgba(7, 29, 73, 0.12) 0%, rgba(7, 29, 73, 0) 80%) #fff; }
```
