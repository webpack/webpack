## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] dimension[14,19|14,17|17,19]integer semicolon[19,20] ident[20,31] colon[31,32] dimension[32,36|32,34|34,36]integer right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="margin-left" name[2,13] value[14,19]
      value: Dimension[14,19] name="px" value=-12 integer name[17,19] value[14,17]
    declarations[1]: Declaration[20,36] name="margin-left" name[20,31] value[32,36]
      value: Dimension[32,36] name="px" value=-1 integer name[34,36] value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: -12px;
  margin-left: -1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-left:-1px}
```

## prints {"mode":"copy"}: code

```
a{margin-left:-12px;margin-left:-1px}
```
