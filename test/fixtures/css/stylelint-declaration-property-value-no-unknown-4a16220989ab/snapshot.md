## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,14] whitespace[14,15] ident[15,19] comma[19,20] whitespace[20,21] ident[21,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="font" name[4,8] value[10,25]
      value[0]: Ident[10,14] value="math"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,19] value="math"
      value[3]: Comma[19,20] value=","
      value[4]: Whitespace[20,21] value=" "
      value[5]: Ident[21,25] value="math"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    math math,
    math;
}

```

## prints {"mode":"minify"}: code

```
a{font:math math,math}
```

## prints {"mode":"copy"}: code

```
a { font: math math, math; }
```
