## tokenizes: tokens

```
ident[0,7] delim[7,8] ident[8,14] whitespace[14,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Ident[0,7] value="postcss"
    prelude[1]: Delim[7,8] value="|"
    prelude[2]: Ident[8,14] value="button"
    prelude[3]: Whitespace[14,19] value="     "
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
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
postcss|button     {color:red}
```
