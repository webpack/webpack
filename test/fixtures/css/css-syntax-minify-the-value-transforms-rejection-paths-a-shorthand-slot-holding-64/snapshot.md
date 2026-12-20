## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] function[18,34|18,33] ident[34,37] comma[37,38] ident[38,42] right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="background" name[2,12] value[13,43]
      value[0]: Ident[13,17] value="none"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Function[18,43] name="linear-gradient" name[18,33]
        value[0]: Ident[34,37] value="red"
        value[1]: Comma[37,38] value=","
        value[2]: Ident[38,42] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: none linear-gradient(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:none linear-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:none linear-gradient(red,blue)}
```
