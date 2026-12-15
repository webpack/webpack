## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] function[23,29|23,28] number[29,30]integer comma[30,31] whitespace[31,32] number[32,33]integer right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="-webkit-transform" name[4,21] value[23,34]
      value: Function[23,34] name="scale" name[23,28]
        value[0]: Number[29,30] value=1 integer value[29,30]
        value[1]: Comma[30,31] value=","
        value[2]: Whitespace[31,32] value=" "
        value[3]: Number[32,33] value=1 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transform: scale(1, 1);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transform:scale(1)}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transform: scale(1, 1); }
```
