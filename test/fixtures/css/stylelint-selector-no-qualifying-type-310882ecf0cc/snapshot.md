## tokenizes: tokens

```
ident[0,3] comma[3,4] whitespace[4,5] delim[5,6] ident[6,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[12,15]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Comma[3,4] value=","
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,11] value="class"
    prelude[5]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
div,
.class {
}

```

## prints {"mode":"copy"}: code

```
div, .class { }
```
