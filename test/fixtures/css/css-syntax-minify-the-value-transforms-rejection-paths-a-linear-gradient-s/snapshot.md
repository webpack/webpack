## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] dimension[29,35|29,32|32,35]integer comma[35,36] ident[36,39] comma[39,40] ident[40,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="background" name[2,12] value[13,45]
      value: Function[13,45] name="linear-gradient" name[13,28]
        value[0]: Dimension[29,35] name="deg" value=180 integer name[32,35] value[29,32]
        value[1]: Comma[35,36] value=","
        value[2]: Ident[36,39] value="red"
        value[3]: Comma[39,40] value=","
        value[4]: Ident[40,44] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(180deg, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(180deg,red,blue)}
```
