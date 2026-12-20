## tokenizes: tokens

```
left-square-bracket[0,1] dimension[1,5|1,2|2,5]integer right-square-bracket[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[7,9]
    prelude[0]: SimpleBlock[0,6] value="["
      value: Dimension[1,5] name="foo" value=0 integer name[2,5] value[1,2]
    prelude[1]: Whitespace[6,7] value=" "
```

## prints {"mode":"beautify"}: code

```
[0foo] {
}

```

## prints {"mode":"copy"}: code

```
[0foo] {}
```
