## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,35] comma[35,36] ident[36,39] whitespace[39,40] ident[40,44] comma[44,45] ident[45,49] right-parenthesis[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,50] name="background" name[2,12] value[13,50]
      value: Function[13,50] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,35] value="top"
        value[3]: Comma[35,36] value=","
        value[4]: Ident[36,39] value="red"
        value[5]: Whitespace[39,40] value=" "
        value[6]: Ident[40,44] value="blue"
        value[7]: Comma[44,45] value=","
        value[8]: Ident[45,49] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to top, red blue, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(0deg,red blue,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to top,red blue,blue)}
```
