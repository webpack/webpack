## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,16|12,13|13,16]integer whitespace[16,17] ident[17,22] whitespace[22,23] function[23,27|23,26] number[27,28]integer comma[28,29] whitespace[29,30] number[30,31]integer comma[31,32] whitespace[32,33] number[33,34]integer right-parenthesis[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="border" name[4,10] value[12,35]
      value[0]: Dimension[12,16] name="rem" value=1 integer name[13,16] value[12,13]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,22] value="solid"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Function[23,35] name="rgb" name[23,26]
        value[0]: Number[27,28] value=0 integer value[27,28]
        value[1]: Comma[28,29] value=","
        value[2]: Whitespace[29,30] value=" "
        value[3]: Number[30,31] value=0 integer value[30,31]
        value[4]: Comma[31,32] value=","
        value[5]: Whitespace[32,33] value=" "
        value[6]: Number[33,34] value=0 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1rem solid rgb(0, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{border:1rem solid#000}
```

## prints {"mode":"copy"}: code

```
a { border: 1rem solid rgb(0, 0, 0) }
```
