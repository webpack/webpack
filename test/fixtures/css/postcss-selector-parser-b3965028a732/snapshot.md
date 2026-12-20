## tokenizes: tokens

```
whitespace[0,3] delim[3,4] ident[4,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[3,21] block[10,21]
    prelude[0]: Delim[3,4] value="|"
    prelude[1]: Ident[4,10] value="button"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
|button {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
|button{color:red}
```

## prints {"mode":"copy"}: code

```
   |button{color:red}
```
