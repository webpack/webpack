## tokenizes: tokens

```
delim[0,1] ident[1,3] comma[3,4] whitespace[4,6] delim[6,7] ident[7,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Comma[3,4] value=","
    prelude[3]: Whitespace[4,6] value=" \n"
    prelude[4]: Delim[6,7] value="."
    prelude[5]: Ident[7,9] value="cd"
    prelude[6]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab,
.cd {
}

```

## prints {"mode":"copy"}: code

```
.ab, 
.cd {}
```
