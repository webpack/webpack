## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] ident[17,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="background" name[2,12] value[13,28]
      value[0]: Ident[13,16] value="red"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,28] value="padding-box"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red padding-box;
}

```

## prints {"mode":"minify"}: code

```
a{background:red padding-box}
```

## prints {"mode":"copy"}: code

```
a{background:red padding-box}
```
