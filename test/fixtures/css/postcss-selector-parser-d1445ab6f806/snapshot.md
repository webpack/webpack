## tokenizes: tokens

```
ident[0,7] delim[7,8] ident[8,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,7] value="-Option"
    prelude[1]: Delim[7,8] value="/"
    prelude[2]: Ident[8,12] value="root"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
-Option/root {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
-Option/root{color:red}
```

## prints {"mode":"copy"}: code

```
-Option/root{color:red}
```
