## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] dimension[17,21|17,19|19,21]integer comma[21,22] whitespace[22,23] percentage[23,26|23,25]integer comma[26,27] whitespace[27,28] dimension[28,33|28,31|31,33]integer right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="width" name[4,9] value[11,34]
      value: Function[11,34] name="clamp" name[11,16]
        value[0]: Dimension[17,21] name="px" value=10 integer name[19,21] value[17,19]
        value[1]: Comma[21,22] value=","
        value[2]: Whitespace[22,23] value=" "
        value[3]: Percentage[23,26] value=50 integer value[23,25]
        value[4]: Comma[26,27] value=","
        value[5]: Whitespace[27,28] value=" "
        value[6]: Dimension[28,33] name="px" value=100 integer name[31,33] value[28,31]
```

## prints {"mode":"beautify"}: code

```
a {
  width: clamp(10px, 50%, 100px);
}

```

## prints {"mode":"minify"}: code

```
a{width:clamp(10px,50%,100px)}
```

## prints {"mode":"copy"}: code

```
a { width: clamp(10px, 50%, 100px); }
```
