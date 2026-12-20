## tokenizes: tokens

```
delim[0,1] ident[1,6] comma[6,7] whitespace[7,8] delim[8,9] ident[9,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[15,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Comma[6,7] value=","
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Delim[8,9] value="."
    prelude[5]: Ident[9,14] value="class"
    prelude[6]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
.class,
.class {
}

```

## prints {"mode":"copy"}: code

```
.class, .class { }
```
