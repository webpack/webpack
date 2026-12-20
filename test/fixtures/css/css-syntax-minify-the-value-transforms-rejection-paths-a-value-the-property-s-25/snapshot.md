## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,26] whitespace[26,27] ident[27,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="background-repeat" name[2,19] value[20,36]
      value[0]: Ident[20,26] value="repeat"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,36] value="no-repeat"
```

## prints {"mode":"beautify"}: code

```
a {
  background-repeat: repeat no-repeat;
}

```

## prints {"mode":"minify"}: code

```
a{background-repeat:repeat no-repeat}
```

## prints {"mode":"copy"}: code

```
a{background-repeat:repeat no-repeat}
```
