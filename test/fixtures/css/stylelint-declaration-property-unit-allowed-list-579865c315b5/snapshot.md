## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,16|12,13|13,16]integer whitespace[16,17] ident[17,22] whitespace[22,23] function[23,28|23,27] dimension[28,34|28,31|31,34]integer comma[34,35] whitespace[35,36] percentage[36,39|36,38]integer comma[39,40] whitespace[40,41] percentage[41,44|41,43]integer comma[44,45] whitespace[45,46] number[46,49]number right-parenthesis[49,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,50] name="border" name[4,10] value[12,50]
      value[0]: Dimension[12,16] name="rem" value=1 integer name[13,16] value[12,13]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,22] value="solid"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Function[23,50] name="hsla" name[23,27]
        value[0]: Dimension[28,34] name="deg" value=162 integer name[31,34] value[28,31]
        value[1]: Comma[34,35] value=","
        value[2]: Whitespace[35,36] value=" "
        value[3]: Percentage[36,39] value=51 integer value[36,38]
        value[4]: Comma[39,40] value=","
        value[5]: Whitespace[40,41] value=" "
        value[6]: Percentage[41,44] value=35 integer value[41,43]
        value[7]: Comma[44,45] value=","
        value[8]: Whitespace[45,46] value=" "
        value[9]: Number[46,49] value=0.8 value[46,49]
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1rem solid hsla(162deg, 51%, 35%, 0.8);
}

```

## prints {"mode":"minify"}: code

```
a{border:1rem solid#2c876bcc}
```

## prints {"mode":"copy"}: code

```
a { border: 1rem solid hsla(162deg, 51%, 35%, 0.8); }
```
