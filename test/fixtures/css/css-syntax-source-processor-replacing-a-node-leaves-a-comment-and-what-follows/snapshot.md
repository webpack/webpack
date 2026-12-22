## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* ident[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[8,28]
  rules[0]: QualifiedRule[8,20] block[9,20]
    prelude: Ident[8,9] value="a"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
  rules[1]: QualifiedRule[20,28] block[21,28]
    prelude: Ident[20,21] value="b"
    declarations: Declaration[22,27] name="top" name[22,25] value[26,27]
      value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
/*! x */
a {
  color: red;
}
b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
/*! x */a{color:red}b{top:0}
```

## prints {"mode":"minify","visit":{"types":["Comment"],"exit":false,"at":[{"type":"Comment","do":"replace","with":"/*y*/"}]}}: code

```
/*! x */a{color:red}b{top:0}
```

## prints {"mode":"copy"}: code

```
/*! x */a{color:red}b{top:0}
```

## prints {"mode":"minify","visit":{"types":["Comment"],"exit":false,"at":[{"type":"Comment","do":"replace","with":"/*y*/"}]}}: visits

```
Comment[0,8] !replace: css syntax: path.replaceWith() cannot edit from a Comment's visitor, which fires as the source is read
```
