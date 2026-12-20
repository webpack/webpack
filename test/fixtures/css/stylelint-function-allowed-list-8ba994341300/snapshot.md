## tokenizes: tokens

```
whitespace[0,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,15] colon[15,16] whitespace[16,17] function[17,23|17,22] number[23,24]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[2,28] block[4,28]
    prelude[0]: Ident[2,3] value="a"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,25] name="transform" name[6,15] value[17,25]
      value: Function[17,25] name="scale" name[17,22]
        value: Number[23,24] value=1 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(1)}
```

## prints {"mode":"copy"}: code

```
  a { transform: scale(1); }
```
