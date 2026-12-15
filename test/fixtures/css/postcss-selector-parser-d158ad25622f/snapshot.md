## tokenizes: tokens

```
ident[0,4] whitespace[4,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Ident[0,4] value="h1 "
    prelude[1]: Whitespace[4,7] value="   "
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
h1\  {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1\ {color:red}
```

## prints {"mode":"copy"}: code

```
h1\    {color:red}
```
