## tokenizes: tokens

```
delim[0,1] ident[1,3] delim[3,4] ident[4,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[7,9]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Delim[3,4] value="."
    prelude[3]: Ident[4,6] value="cd"
    prelude[4]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab.cd {
}

```

## prints {"mode":"copy"}: code

```
.ab.cd {}
```
