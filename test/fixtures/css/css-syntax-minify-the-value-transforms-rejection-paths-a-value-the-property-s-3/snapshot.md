## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,29] whitespace[29,30] ident[30,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="background-repeat" name[2,19] value[20,39]
      value[0]: Ident[20,29] value="no-repeat"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Ident[30,39] value="no-repeat"
```

## prints {"mode":"beautify"}: code

```
a {
  background-repeat: no-repeat no-repeat;
}

```

## prints {"mode":"minify"}: code

```
a{background-repeat:no-repeat}
```

## prints {"mode":"copy"}: code

```
a{background-repeat:no-repeat no-repeat}
```
