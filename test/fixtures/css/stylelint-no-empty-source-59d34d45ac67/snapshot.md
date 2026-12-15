## tokenizes: tokens

```
whitespace[0,2] delim[2,3] ident[3,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[2,11] block[9,11]
    prelude[0]: Delim[2,3] value="."
    prelude[1]: Ident[3,8] value="class"
    prelude[2]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
.class {
}

```

## prints {"mode":"copy"}: code

```
"\r\n.class {}"
```
