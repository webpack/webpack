## tokenizes: tokens

```
delim[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
  rules: QualifiedRule[0,4] block[2,4]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Whitespace[1,2] value=" "
```

## prints {"mode":"beautify"}: code

```
* {
}

```

## prints {"mode":"copy"}: code

```
* {}
```
