## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,11|4,9|9,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="x" name[2,3] value[4,11]
      value: Dimension[4,11] name="ms" value=-1250 integer name[9,11] value[4,9]
```

## prints {"mode":"beautify"}: code

```
a {
  x: -1250ms;
}

```

## prints {"mode":"minify"}: code

```
a{x:-1.25s}
```

## prints {"mode":"copy"}: code

```
a{x:-1250ms}
```
