## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] comma[32,33] ident[33,37] whitespace[37,38] percentage[38,42|38,41]integer right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="background" name[2,12] value[13,43]
      value: Function[13,43] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Comma[32,33] value=","
        value[2]: Ident[33,37] value="blue"
        value[3]: Whitespace[37,38] value=" "
        value[4]: Percentage[38,42] value=100 integer value[38,41]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red, blue 100%);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red,blue 100%)}
```
