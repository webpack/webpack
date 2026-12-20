## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* ident[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] ident[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[11,17]
  rules: QualifiedRule[11,17] block[12,17]
    prelude: Ident[11,12] value="a"
    declarations: Declaration[13,16] name="b" name[13,14] value[15,16]
      value: Ident[15,16] value="c"
```

## prints {"mode":"beautify"}: code

```
/*! keep */
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
/*! keep */a{b:c}
```

## prints {"mode":"copy"}: code

```
/*! keep */a{b:c}
```
