## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer whitespace[30,31] dimension[31,34|31,32|32,34]integer whitespace[34,35] dimension[35,38|35,36|36,38]integer whitespace[38,39] dimension[39,42|39,40|40,42]integer semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="-webkit-border-radius" name[4,25] value[27,42]
      value[0]: Dimension[27,30] name="px" value=1 integer name[28,30] value[27,28]
      value[1]: Whitespace[30,31] value=" "
      value[2]: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
      value[3]: Whitespace[34,35] value=" "
      value[4]: Dimension[35,38] name="px" value=1 integer name[36,38] value[35,36]
      value[5]: Whitespace[38,39] value=" "
      value[6]: Dimension[39,42] name="px" value=1 integer name[40,42] value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-border-radius: 1px 1px 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-border-radius:1px}
```

## prints {"mode":"copy"}: code

```
a { -webkit-border-radius: 1px 1px 1px 1px; }
```
