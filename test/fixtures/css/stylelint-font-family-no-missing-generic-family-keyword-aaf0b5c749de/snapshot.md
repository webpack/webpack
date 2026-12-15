## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,14] whitespace[14,15] delim[15,16] whitespace[16,17] ident[17,23] whitespace[23,24] ident[24,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="font" name[4,8] value[10,28]
      value[0]: Ident[10,14] value="math"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Delim[15,16] value="/"
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,23] value="normal"
      value[5]: Whitespace[23,24] value=" "
      value[6]: Ident[24,28] value="math"
```

## prints {"mode":"beautify"}: code

```
a {
  font: math / normal math;
}

```

## prints {"mode":"minify"}: code

```
a{font:math/normal math}
```

## prints {"mode":"copy"}: code

```
a { font: math / normal math; }
```
