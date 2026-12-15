## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="container-type" name[4,18] value[20,32]
      value: Ident[20,32] value="scroll-state"
```

## prints {"mode":"beautify"}: code

```
a {
  container-type: scroll-state;
}

```

## prints {"mode":"minify"}: code

```
a{container-type:scroll-state}
```

## prints {"mode":"copy"}: code

```
a { container-type: scroll-state }
```
