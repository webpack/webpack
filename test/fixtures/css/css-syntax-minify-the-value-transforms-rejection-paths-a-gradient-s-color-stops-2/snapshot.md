## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,28|13,27] ident[28,31] comma[31,32] ident[32,36] whitespace[36,37] dimension[37,42|37,38|38,42]integer right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="background" name[2,12] value[13,43]
      value: Function[13,43] name="conic-gradient" name[13,27]
        value[0]: Ident[28,31] value="red"
        value[1]: Comma[31,32] value=","
        value[2]: Ident[32,36] value="blue"
        value[3]: Whitespace[36,37] value=" "
        value[4]: Dimension[37,42] name="turn" value=1 integer name[38,42] value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  background: conic-gradient(red, blue 1turn);
}

```

## prints {"mode":"minify"}: code

```
a{background:conic-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:conic-gradient(red,blue 1turn)}
```
