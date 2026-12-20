## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="background" name[2,12] value[13,20]
      value[0]: Ident[13,16] value="red"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red red;
}

```

## prints {"mode":"minify"}: code

```
a{background:red red}
```

## prints {"mode":"copy"}: code

```
a{background:red red}
```
