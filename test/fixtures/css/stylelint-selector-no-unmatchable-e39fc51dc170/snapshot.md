## tokenizes: tokens

```
colon[0,1] ident[1,5] delim[5,6] ident[6,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="host"
    prelude[2]: Delim[5,6] value="."
    prelude[3]: Ident[6,9] value="foo"
    prelude[4]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
:host.foo {
}

```

## prints {"mode":"copy"}: code

```
:host.foo {}
```
