## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] dimension[16,22|16,19|19,22]integer comma[22,23] whitespace[23,24] number[24,25]integer comma[25,26] whitespace[26,27] number[27,29]integer comma[29,30] whitespace[30,31] number[31,32]integer right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,33]
      value: Function[11,33] name="hsla" name[11,15]
        value[0]: Dimension[16,22] name="pix" value=255 integer name[19,22] value[16,19]
        value[1]: Comma[22,23] value=","
        value[2]: Whitespace[23,24] value=" "
        value[3]: Number[24,25] value=0 integer value[24,25]
        value[4]: Comma[25,26] value=","
        value[5]: Whitespace[26,27] value=" "
        value[6]: Number[27,29] value=51 integer value[27,29]
        value[7]: Comma[29,30] value=","
        value[8]: Whitespace[30,31] value=" "
        value[9]: Number[31,32] value=1 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(255pix, 0, 51, 1);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsla(255pix,0,51,1)}
```

## prints {"mode":"copy"}: code

```
a { color: hsla(255pix, 0, 51, 1); }
```
