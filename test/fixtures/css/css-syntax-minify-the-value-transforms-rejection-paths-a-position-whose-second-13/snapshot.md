## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,25] whitespace[25,26] ident[26,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="background-repeat" name[2,19] value[20,32]
      value[0]: Ident[20,25] value="round"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Ident[26,32] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  background-repeat: round center;
}

```

## prints {"mode":"minify"}: code

```
a{background-repeat:round center}
```

## prints {"mode":"copy"}: code

```
a{background-repeat:round center}
```
