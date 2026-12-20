## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] whitespace[16,17] ident[17,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="background" name[2,12] value[13,25]
      value[0]: Ident[13,16] value="red"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,25] value="repeat-x"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red repeat-x;
}

```

## prints {"mode":"minify"}: code

```
a{background:red repeat-x}
```

## prints {"mode":"copy"}: code

```
a{background:red repeat-x}
```
