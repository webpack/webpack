## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,19] whitespace[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="background" name[2,12] value[13,23]
      value[0]: Ident[13,19] value="center"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: center red;
}

```

## prints {"mode":"minify"}: code

```
a{background:center red}
```

## prints {"mode":"copy"}: code

```
a{background:center red}
```
