## tokenizes: tokens

```
delim[0,1] left-curly-bracket[1,2] right-curly-bracket[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
  rules: QualifiedRule[0,3] block[1,3]
    prelude: Delim[0,1] value="#"
```

## prints {"mode":"beautify"}: code

```
# {
}

```

## prints {"mode":"copy"}: code

```
#{}
```
