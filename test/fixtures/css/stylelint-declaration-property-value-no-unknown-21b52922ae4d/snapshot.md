## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,21] whitespace[21,22] ident[22,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="font-family" name[4,15] value[17,26]
      value[0]: Ident[17,21] value="math"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,26] value="math"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: math math;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:math math}
```

## prints {"mode":"copy"}: code

```
a { font-family: math math; }
```
