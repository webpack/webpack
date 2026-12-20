## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] semicolon[16,17] ident[17,27] colon[27,28] ident[28,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="transform" name[2,11] value[12,16]
      value: Ident[12,16] value="none"
    declarations[1]: Declaration[17,32] name="transition" name[17,27] value[28,32]
      value: Ident[28,32] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  transform: none;
  transition: none;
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
a{transform:none;transition:none}
```
