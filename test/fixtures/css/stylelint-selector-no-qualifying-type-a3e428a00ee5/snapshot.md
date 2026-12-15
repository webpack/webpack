## tokenizes: tokens

```
ident[0,3] whitespace[3,4] delim[4,5] ident[5,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[11,14]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value="."
    prelude[3]: Ident[5,10] value="class"
    prelude[4]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
div .class {
}

```

## prints {"mode":"copy"}: code

```
div .class { }
```
