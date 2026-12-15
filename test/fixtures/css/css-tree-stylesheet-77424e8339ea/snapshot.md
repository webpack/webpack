## tokenizes: tokens

```
number[0,3]integer whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[4,6]
    prelude[0]: Number[0,3] value=100 integer value[0,3]
    prelude[1]: Whitespace[3,4] value=" "
```

## prints {"mode":"beautify"}: code

```
100 {
}

```

## prints {"mode":"copy"}: code

```
100 {}
```
