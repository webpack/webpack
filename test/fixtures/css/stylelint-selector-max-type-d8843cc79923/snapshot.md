## tokenizes: tokens

```
ident[0,3] comma[3,4] whitespace[4,6] ident[6,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Comma[3,4] value=","
    prelude[2]: Whitespace[4,6] value=" \n"
    prelude[3]: Ident[6,9] value="bar"
    prelude[4]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
foo,
bar {
}

```

## prints {"mode":"copy"}: code

```
foo, 
bar {}
```
