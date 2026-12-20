## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] ident[16,21] whitespace[21,22] function[22,27|22,26] dimension[27,33|27,30|30,33]integer comma[33,34] whitespace[34,35] percentage[35,38|35,37]integer comma[38,39] whitespace[39,40] percentage[40,43|40,42]integer comma[43,44] whitespace[44,45] number[45,48]number right-parenthesis[48,49] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="border" name[4,10] value[12,49]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,21] value="solid"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Function[22,49] name="hsla" name[22,26]
        value[0]: Dimension[27,33] name="deg" value=162 integer name[30,33] value[27,30]
        value[1]: Comma[33,34] value=","
        value[2]: Whitespace[34,35] value=" "
        value[3]: Percentage[35,38] value=51 integer value[35,37]
        value[4]: Comma[38,39] value=","
        value[5]: Whitespace[39,40] value=" "
        value[6]: Percentage[40,43] value=35 integer value[40,42]
        value[7]: Comma[43,44] value=","
        value[8]: Whitespace[44,45] value=" "
        value[9]: Number[45,48] value=0.8 value[45,48]
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1px solid hsla(162deg, 51%, 35%, 0.8);
}

```

## prints {"mode":"minify"}: code

```
a{border:1px solid#2c876bcc}
```

## prints {"mode":"copy"}: code

```
a { border: 1px solid hsla(162deg, 51%, 35%, 0.8); }
```
