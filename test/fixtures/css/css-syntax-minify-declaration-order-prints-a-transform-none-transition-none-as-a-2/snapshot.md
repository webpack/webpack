## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] semicolon[17,18] ident[18,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="transition" name[2,12] value[13,17]
      value: Ident[13,17] value="none"
    declarations[1]: Declaration[18,32] name="transform" name[18,27] value[28,32]
      value: Ident[28,32] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: none;
  transform: none;
}

```

## prints {"mode":"minify"}: code

```
a{transition:none;transform:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{transition:none;transform:none}
```

## prints {"mode":"copy"}: code

```
a{transition:none;transform:none}
```
