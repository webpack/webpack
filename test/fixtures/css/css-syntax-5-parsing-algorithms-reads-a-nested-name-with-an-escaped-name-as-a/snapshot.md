## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] left-curly-bracket[8,9] ident[9,10] right-curly-bracket[10,11] whitespace[11,12] ident[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--x" name[2,7] value[8,13]
      value[0]: SimpleBlock[8,11] value="{"
        value: Ident[9,10] value="b"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,13] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  \2d-x: {b} c;
}

```

## prints {"mode":"minify"}: code

```
a{--x:{b}c}
```

## prints {"mode":"copy"}: code

```
a{\2d-x:{b} c}
```
