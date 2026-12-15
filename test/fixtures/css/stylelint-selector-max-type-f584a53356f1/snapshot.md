## tokenizes: tokens

```
ident[0,3] colon[3,4] ident[4,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Ident[4,9] value="hover"
    prelude[3]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
foo:hover {
}

```

## prints {"mode":"copy"}: code

```
foo:hover {}
```
