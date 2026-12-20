## tokenizes: tokens

```
delim[0,1] ident[1,4] delim[4,5] ident[5,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[11,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Delim[4,5] value="."
    prelude[3]: Ident[5,10] value="class"
    prelude[4]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo.class {
}

```

## prints {"mode":"copy"}: code

```
.foo.class { }
```
