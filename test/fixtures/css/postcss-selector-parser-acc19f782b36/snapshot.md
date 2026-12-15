## tokenizes: tokens

```
ident[0,7] delim[7,8] delim[8,9] whitespace[9,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Ident[0,7] value="postcss"
    prelude[1]: Delim[7,8] value="|"
    prelude[2]: Delim[8,9] value="*"
    prelude[3]: Whitespace[9,14] value="     "
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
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
postcss|*     {color:red}
```
