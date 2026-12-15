## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] ident[16,21] whitespace[21,22] function[22,27|22,26] dimension[27,33|27,30|30,33]integer comma[33,34] whitespace[34,35] number[35,37]integer comma[37,38] whitespace[38,39] number[39,41]integer comma[41,42] whitespace[42,43] number[43,46]number right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="border" name[4,10] value[12,47]
      value[0]: Dimension[12,15] name="em" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,21] value="solid"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Function[22,47] name="hsla" name[22,26]
        value[0]: Dimension[27,33] name="deg" value=162 integer name[30,33] value[27,30]
        value[1]: Comma[33,34] value=","
        value[2]: Whitespace[34,35] value=" "
        value[3]: Number[35,37] value=51 integer value[35,37]
        value[4]: Comma[37,38] value=","
        value[5]: Whitespace[38,39] value=" "
        value[6]: Number[39,41] value=35 integer value[39,41]
        value[7]: Comma[41,42] value=","
        value[8]: Whitespace[42,43] value=" "
        value[9]: Number[43,46] value=0.8 value[43,46]
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1em solid hsla(162deg, 51, 35, 0.8);
}

```

## prints {"mode":"minify"}: code

```
a{border:1em solid hsla(162deg,51,35,.8)}
```

## prints {"mode":"copy"}: code

```
a { border: 1em solid hsla(162deg, 51, 35, 0.8); }
```
