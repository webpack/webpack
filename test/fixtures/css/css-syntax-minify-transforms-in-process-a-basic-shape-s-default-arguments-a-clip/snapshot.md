## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] ident[19,31] whitespace[31,32] ident[32,34] whitespace[34,35] dimension[35,39|35,37|37,39]integer whitespace[39,40] dimension[40,44|40,42|42,44]integer right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="clip-path" name[2,11] value[12,45]
      value: Function[12,45] name="circle" name[12,18]
        value[0]: Ident[19,31] value="closest-side"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,34] value="at"
        value[3]: Whitespace[34,35] value=" "
        value[4]: Dimension[35,39] name="px" value=10 integer name[37,39] value[35,37]
        value[5]: Whitespace[39,40] value=" "
        value[6]: Dimension[40,44] name="px" value=20 integer name[42,44] value[40,42]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: circle(closest-side at 10px 20px);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:circle(at 10px 20px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:circle(closest-side at 10px 20px)}
```
