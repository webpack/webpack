## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,21|15,20] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] ident[25,42] colon[42,43] whitespace[43,44] function[44,50|44,49] number[50,51]integer right-parenthesis[51,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,23] name="transform" name[4,13] value[15,23]
      value: Function[15,23] name="scale" name[15,20]
        value: Number[21,22] value=1 integer value[21,22]
    declarations[1]: Declaration[25,52] name="-webkit-transform" name[25,42] value[44,52]
      value: Function[44,52] name="scale" name[44,49]
        value: Number[50,51] value=1 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(1);
  -webkit-transform: scale(1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(1);-webkit-transform:scale(1)}
```

## prints {"mode":"copy"}: code

```
a { transform: scale(1); -webkit-transform: scale(1); }
```
