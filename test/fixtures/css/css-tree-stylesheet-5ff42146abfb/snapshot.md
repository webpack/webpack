## tokenizes: tokens

```
whitespace[0,1] delim[1,2] whitespace[2,3] left-curly-bracket[3,4] right-curly-bracket[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[1,5] block[3,5]
    prelude[0]: Delim[1,2] value="?"
    prelude[1]: Whitespace[2,3] value=" "
```

## prints {"mode":"beautify"}: code

```
? {
}

```

## prints {"mode":"copy"}: code

```
 ? {}
```
