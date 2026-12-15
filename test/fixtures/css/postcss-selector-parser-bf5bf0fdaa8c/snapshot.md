## tokenizes: tokens

```
delim[0,1] comment[1,9|3,7|1,3]/* delim[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Delim[9,10] value="*"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
*/*test*/* {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
**{color:red}
```

## prints {"mode":"copy"}: code

```
*/*test*/*{color:red}
```
