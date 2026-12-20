## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,13] colon[13,14] whitespace[14,15] dimension[15,19|15,17|17,19]integer semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,32] colon[32,33] whitespace[33,34] function[34,38|34,37] percentage[38,41|38,40]integer comma[41,42] whitespace[42,43] dimension[43,47|43,45|45,47]integer right-parenthesis[47,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: QualifiedRule[0,22] block[6,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,19] name="--foo" name[8,13] value[15,19]
      value: Dimension[15,19] name="px" value=10 integer name[17,19] value[15,17]
  rules[1]: QualifiedRule[23,51] block[25,51]
    prelude[0]: Ident[23,24] value="a"
    prelude[1]: Whitespace[24,25] value=" "
    declarations: Declaration[27,48] name="--foo" name[27,32] value[34,48]
      value: Function[34,48] name="min" name[34,37]
        value[0]: Percentage[38,41] value=50 integer value[38,40]
        value[1]: Comma[41,42] value=","
        value[2]: Whitespace[42,43] value=" "
        value[3]: Dimension[43,47] name="px" value=10 integer name[45,47] value[43,45]
```

## prints {"mode":"beautify"}: code

```
:root {
  --foo: 10px;
}
a {
  --foo: min(50%, 10px);
}

```

## prints {"mode":"minify"}: code

```
:root{--foo:10px}a{--foo:min(50%,10px)}
```

## prints {"mode":"copy"}: code

```
:root { --foo: 10px; } a { --foo: min(50%, 10px); }
```
