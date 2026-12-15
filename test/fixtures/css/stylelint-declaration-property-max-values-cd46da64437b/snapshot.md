## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] function[23,29|23,28] number[29,30]integer right-parenthesis[30,31] whitespace[31,32] function[32,39|32,38] dimension[39,44|39,41|41,44]integer right-parenthesis[44,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="-webkit-transform" name[4,21] value[23,45]
      value[0]: Function[23,31] name="scale" name[23,28]
        value: Number[29,30] value=1 integer value[29,30]
      value[1]: Whitespace[31,32] value=" "
      value[2]: Function[32,45] name="rotate" name[32,38]
        value: Dimension[39,44] name="deg" value=30 integer name[41,44] value[39,41]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transform: scale(1) rotate(30deg);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transform:scale(1)rotate(30deg)}
```

## prints {"mode":"copy"}: code

```
a { -webkit-transform: scale(1) rotate(30deg); }
```
