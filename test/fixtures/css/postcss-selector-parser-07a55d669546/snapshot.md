## tokenizes: tokens

```
whitespace[0,3] ident[3,10] delim[10,11] ident[11,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[3,28] block[17,28]
    prelude[0]: Ident[3,10] value="postcss"
    prelude[1]: Delim[10,11] value="|"
    prelude[2]: Ident[11,17] value="button"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
postcss|button {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
postcss|button{color:red}
```

## prints {"mode":"copy"}: code

```
   postcss|button{color:red}
```
