## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] dimension[18,21|18,19|19,21]integer whitespace[21,22] ident[22,27] whitespace[27,28] number[28,29]integer whitespace[29,30] number[30,31]integer whitespace[31,32] number[32,33]integer whitespace[33,34] number[34,35]integer right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="clip-path" name[2,11] value[12,36]
      value: Function[12,36] name="inset" name[12,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Ident[22,27] value="round"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Number[28,29] value=0 integer value[28,29]
        value[5]: Whitespace[29,30] value=" "
        value[6]: Number[30,31] value=0 integer value[30,31]
        value[7]: Whitespace[31,32] value=" "
        value[8]: Number[32,33] value=0 integer value[32,33]
        value[9]: Whitespace[33,34] value=" "
        value[10]: Number[34,35] value=0 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: inset(1px round 0 0 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:inset(1px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:inset(1px round 0 0 0 0)}
```
