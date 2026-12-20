## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] delim[7,8] ident[8,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[14,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Delim[7,8] value="."
    prelude[4]: Ident[8,13] value="class"
    prelude[5]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
.class .class {
}

```

## prints {"mode":"copy"}: code

```
.class .class { }
```
