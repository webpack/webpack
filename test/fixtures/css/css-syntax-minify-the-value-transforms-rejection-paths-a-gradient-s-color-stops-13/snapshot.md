## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] comma[32,33] ident[33,37] whitespace[37,38] percentage[38,41|38,40]integer right-parenthesis[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="background" name[2,12] value[13,42]
      value: Function[13,42] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Comma[32,33] value=","
        value[2]: Ident[33,37] value="blue"
        value[3]: Whitespace[37,38] value=" "
        value[4]: Percentage[38,41] value=90 integer value[38,40]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red, blue 90%);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red,blue 90%)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red,blue 90%)}
```
