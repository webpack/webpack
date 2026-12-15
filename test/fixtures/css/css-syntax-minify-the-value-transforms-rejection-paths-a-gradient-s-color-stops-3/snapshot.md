## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,28|13,27] ident[28,31] comma[31,32] ident[32,36] whitespace[36,37] dimension[37,43|37,40|40,43]integer right-parenthesis[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[1,45]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,44] name="background" name[2,12] value[13,44]
      value: Function[13,44] name="conic-gradient" name[13,27]
        value[0]: Ident[28,31] value="red"
        value[1]: Comma[31,32] value=","
        value[2]: Ident[32,36] value="blue"
        value[3]: Whitespace[36,37] value=" "
        value[4]: Dimension[37,43] name="deg" value=360 integer name[40,43] value[37,40]
```

## prints {"mode":"beautify"}: code

```
a {
  background: conic-gradient(red, blue 360deg);
}

```

## prints {"mode":"minify"}: code

```
a{background:conic-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:conic-gradient(red,blue 360deg)}
```
