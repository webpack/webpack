## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] ident[17,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="background" name[2,12] value[13,23]
      value[0]: Ident[13,16] value="red"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,23] value="repeat"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red repeat;
}

```

## prints {"mode":"minify"}: code

```
a{background:red}
```

## prints {"mode":"copy"}: code

```
a{background:red repeat}
```
