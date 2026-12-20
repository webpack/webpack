## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[7,20]
  rules: QualifiedRule[7,20] block[9,20]
    prelude[0]: Delim[7,8] value="|"
    prelude[1]: Ident[8,9] value="b"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
/* c */
|b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
|b{color:red}
```

## prints {"mode":"copy"}: code

```
/* c */|b{color:red}
```
