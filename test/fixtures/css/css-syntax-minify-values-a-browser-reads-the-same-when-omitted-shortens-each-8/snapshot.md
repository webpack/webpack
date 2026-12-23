## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] percentage[22,25|22,24]integer percentage[25,28|25,27]integer comma[28,29] percentage[29,32|29,31]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="background-position" name[2,21] value[22,32]
      value[0]: Percentage[22,25] value=10 integer value[22,24]
      value[1]: Percentage[25,28] value=73 integer value[25,27]
      value[2]: Comma[28,29] value=","
      value[3]: Percentage[29,32] value=90 integer value[29,31]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position:
    10% 73%,
    90%;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:10%73%,90%}
```

## prints {"mode":"copy"}: code

```
a{background-position:10%73%,90%}
```
