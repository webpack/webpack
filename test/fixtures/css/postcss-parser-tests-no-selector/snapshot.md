## tokenizes: tokens

```
left-curly-bracket[0,1] right-curly-bracket[1,2] whitespace[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
  rules: QualifiedRule[0,2] block[0,2]
```

## prints {"mode":"beautify"}: code

```
 {
}

```

## prints {"mode":"copy"}: code

```
{}

```
