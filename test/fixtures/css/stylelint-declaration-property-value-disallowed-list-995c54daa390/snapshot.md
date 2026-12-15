## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] function[23,31|23,30] number[31,32]integer comma[32,33] whitespace[33,34] number[34,35]integer comma[35,36] whitespace[36,37] number[37,38]integer right-parenthesis[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="-webkit-transform" name[4,21] value[23,39]
      value: Function[23,39] name="scale3d" name[23,30]
        value[0]: Number[31,32] value=1 integer value[31,32]
        value[1]: Comma[32,33] value=","
        value[2]: Whitespace[33,34] value=" "
        value[3]: Number[34,35] value=2 integer value[34,35]
        value[4]: Comma[35,36] value=","
        value[5]: Whitespace[36,37] value=" "
        value[6]: Number[37,38] value=3 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transform: scale3d(1, 2, 3);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transform:scale3d(1,2,3)}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transform: scale3d(1, 2, 3) }
```
