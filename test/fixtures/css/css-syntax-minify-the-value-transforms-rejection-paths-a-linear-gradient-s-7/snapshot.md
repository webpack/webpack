## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] comma[32,33] ident[33,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="background" name[2,12] value[13,38]
      value: Function[13,38] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Comma[32,33] value=","
        value[2]: Ident[33,37] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red,blue)}
```
