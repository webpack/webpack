## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,6] comment[6,10|8,8|6,8]/* delim[10,11] ident[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="b" name[2,3] value[4,12]
      value[0]: Ident[4,6] value="x-"
      value[1]: Delim[10,11] value=">"
      value[2]: Ident[11,12] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  b: x-/**/>y;
}

```

## prints {"mode":"minify"}: code

```
a{b:x- >y}
```

## prints {"mode":"copy"}: code

```
a{b:x-/**/>y}
```
