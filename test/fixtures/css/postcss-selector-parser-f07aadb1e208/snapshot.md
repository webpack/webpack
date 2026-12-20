## tokenizes: tokens

```
whitespace[0,3] ident[3,10] delim[10,11] delim[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[3,23] block[12,23]
    prelude[0]: Ident[3,10] value="postcss"
    prelude[1]: Delim[10,11] value="|"
    prelude[2]: Delim[11,12] value="*"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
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
