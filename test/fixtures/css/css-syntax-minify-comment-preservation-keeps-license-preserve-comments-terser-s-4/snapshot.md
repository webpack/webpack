## tokenizes: tokens

```
comment[0,17|2,15|0,2]/* ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[17,23]
  rules: QualifiedRule[17,23] block[18,23]
    prelude: Ident[17,18] value="a"
    declarations: Declaration[19,22] name="x" name[19,20] value[21,22]
      value: Number[21,22] value=1 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
/* just a note */
a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
a{x:1}
```

## prints {"mode":"copy"}: code

```
/* just a note */a{x:1}
```
