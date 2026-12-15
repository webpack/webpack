## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,14] whitespace[14,15] ident[15,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="font" name[4,8] value[10,19]
      value[0]: Ident[10,14] value="math"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,19] value="math"
```

## prints {"mode":"beautify"}: code

```
a {
  font: math math;
}

```

## prints {"mode":"minify"}: code

```
a{font:math math}
```

## prints {"mode":"copy"}: code

```
a { font: math math; }
```
