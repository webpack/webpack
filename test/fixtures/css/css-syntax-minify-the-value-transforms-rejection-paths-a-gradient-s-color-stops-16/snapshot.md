## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] comma[32,33] ident[33,37] whitespace[37,38] dimension[38,44|38,41|41,44]integer right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="background" name[2,12] value[13,45]
      value: Function[13,45] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Comma[32,33] value=","
        value[2]: Ident[33,37] value="blue"
        value[3]: Whitespace[37,38] value=" "
        value[4]: Dimension[38,44] name="deg" value=360 integer name[41,44] value[38,41]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red, blue 360deg);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red,blue 360deg)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red,blue 360deg)}
```
