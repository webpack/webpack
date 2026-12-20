## tokenizes: tokens

```
delim[0,1] colon[1,2] ident[2,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[7,9]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,6] value="host"
    prelude[3]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
*:host {
}

```

## prints {"mode":"copy"}: code

```
*:host {}
```
