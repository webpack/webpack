## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] comment[5,9|7,7|5,7]/* ident[9,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="b" name[2,3] value[4,14]
      value[0]: Ident[4,5] value="x"
      value[1]: Ident[9,14] value="@y"
```

## prints {"mode":"beautify"}: code

```
a {
  b: x/**/\40 y;
}

```

## prints {"mode":"minify"}: code

```
a{b:x \40y}
```

## prints {"mode":"copy"}: code

```
a{b:x/**/\40 y}
```
