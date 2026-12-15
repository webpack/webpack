## tokenizes: tokens

```
ident[0,7] delim[7,8] delim[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Ident[0,7] value="postcss"
    prelude[1]: Delim[7,8] value="|"
    prelude[2]: Delim[8,9] value="*"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
postcss|* {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
postcss|*{color:red}
```

## prints {"mode":"copy"}: code

```
postcss|*{color:red}
```
