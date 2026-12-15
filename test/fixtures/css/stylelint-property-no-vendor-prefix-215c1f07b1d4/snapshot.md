## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] function[23,29|23,28] number[29,30]integer right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] ident[33,42] colon[42,43] whitespace[43,44] function[44,50|44,49] number[50,51]integer right-parenthesis[51,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,31] name="-webkit-transform" name[4,21] value[23,31]
      value: Function[23,31] name="scale" name[23,28]
        value: Number[29,30] value=1 integer value[29,30]
    declarations[1]: Declaration[33,52] name="transform" name[33,42] value[44,52]
      value: Function[44,52] name="scale" name[44,49]
        value: Number[50,51] value=1 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transform: scale(1);
  transform: scale(1);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transform:scale(1);transform:scale(1)}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transform: scale(1); transform: scale(1); }
```
