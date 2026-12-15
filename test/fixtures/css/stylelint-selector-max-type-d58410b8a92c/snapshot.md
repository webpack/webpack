## tokenizes: tokens

```
ident[0,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[9,11]
    prelude[0]: Ident[0,8] value="fieldset"
    prelude[1]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
fieldset {
}

```

## prints {"mode":"copy"}: code

```
fieldset {}
```
