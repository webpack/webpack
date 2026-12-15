## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,26] whitespace[26,27] ident[27,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="background-repeat" name[2,19] value[20,33]
      value[0]: Ident[20,26] value="repeat"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,33] value="repeat"
```

## prints {"mode":"beautify"}: code

```
a {
  background-repeat: repeat repeat;
}

```

## prints {"mode":"minify"}: code

```
a{background-repeat:repeat}
```

## prints {"mode":"copy"}: code

```
a{background-repeat:repeat repeat}
```
