## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-square-bracket[6,7] ident[7,8] comment[8,13|10,11|8,10]/* ident[13,14] right-square-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="--x" name[2,5] value[6,15]
      value: SimpleBlock[6,15] value="["
        value[0]: Ident[7,8] value="a"
        value[1]: Ident[13,14] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: [a/*c*/b];
}

```

## prints {"mode":"minify"}: code

```
a{--x:[a b]}
```

## prints {"mode":"copy"}: code

```
a{--x:[a/*c*/b]}
```
