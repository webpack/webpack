## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] right-square-bracket[2,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[4,6]
    prelude[0]: SimpleBlock[0,3] value="["
      value: Delim[1,2] value="&"
    prelude[1]: Whitespace[3,4] value=" "
```

## prints {"mode":"beautify"}: code

```
[&] {
}

```

## prints {"mode":"copy"}: code

```
[&] {}
```
