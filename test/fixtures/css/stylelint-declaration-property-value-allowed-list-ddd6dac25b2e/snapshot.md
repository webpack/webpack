## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] function[23,33|23,32] number[33,34]integer comma[34,35] whitespace[35,36] number[36,37]integer right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="-webkit-transform" name[4,21] value[23,38]
      value: Function[23,38] name="translate" name[23,32]
        value[0]: Number[33,34] value=1 integer value[33,34]
        value[1]: Comma[34,35] value=","
        value[2]: Whitespace[35,36] value=" "
        value[3]: Number[36,37] value=1 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transform: translate(1, 1);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transform:translate(1,1)}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transform: translate(1, 1); }
```
