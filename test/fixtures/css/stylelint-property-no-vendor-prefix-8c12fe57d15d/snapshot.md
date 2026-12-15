## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] function[23,29|23,28] number[29,30]integer right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="-wEbKiT-tRaNsFoRm" name[4,21] value[23,31]
      value: Function[23,31] name="scale" name[23,28]
        value: Number[29,30] value=1 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transform: scale(1);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transform:scale(1)}
```

## prints {"mode":"copy"}: code

```
a { -wEbKiT-tRaNsFoRm: scale(1); }
```
