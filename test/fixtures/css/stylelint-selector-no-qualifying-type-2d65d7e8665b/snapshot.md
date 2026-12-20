## tokenizes: tokens

```
delim[0,1] ident[1,6] comma[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[10,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Comma[6,7] value=","
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,9] value="p"
    prelude[5]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
.class,
p {
}

```

## prints {"mode":"copy"}: code

```
.class, p { }
```
