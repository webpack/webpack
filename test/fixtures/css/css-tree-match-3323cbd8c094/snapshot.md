## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] comma[7,8] whitespace[8,9] ident[9,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value[0]: Ident[4,7] value="red"
      value[1]: Comma[7,8] value=","
      value[2]: Whitespace[8,9] value=" "
      value[3]: Ident[9,12] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  p: red, red;
}

```

## prints {"mode":"minify"}: code

```
a{p:red,red}
```

## prints {"mode":"copy"}: code

```
a{p:red, red}
```
