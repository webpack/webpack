## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,19] whitespace[19,20] ident[20,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="mask-repeat" name[2,13] value[14,25]
      value[0]: Ident[14,19] value="round"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,25] value="round"
```

## prints {"mode":"beautify"}: code

```
a {
  mask-repeat: round round;
}

```

## prints {"mode":"minify"}: code

```
a{mask-repeat:round}
```

## prints {"mode":"copy"}: code

```
a{mask-repeat:round round}
```
