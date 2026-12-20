## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] number[18,21]integer right-parenthesis[21,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="z-index" name[4,11] value[13,22]
      value: Function[13,22] name="sign" name[13,17]
        value: Number[18,21] value=-10 integer value[18,21]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: sign(-10);
}

```

## prints {"mode":"minify"}: code

```
a{z-index:-1}
```

## prints {"mode":"copy"}: code

```
a { z-index: sign(-10); }
```
