## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[11,24]
  rules: QualifiedRule[11,24] block[13,24]
    prelude[0]: Delim[11,12] value="."
    prelude[1]: Ident[12,13] value="v"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
/* inert */
.v {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.v{color:red}
```

## prints {"mode":"copy"}: code

```
/* inert */.v{color:red}
```
