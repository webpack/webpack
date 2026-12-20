## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,27] colon[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer whitespace[32,33] dimension[33,36|33,34|34,36]integer comma[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer whitespace[41,42] dimension[42,45|42,43|43,45]integer semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="-webkit-background-size" name[4,27] value[29,45]
      value[0]: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
      value[1]: Whitespace[32,33] value=" "
      value[2]: Dimension[33,36] name="px" value=2 integer name[34,36] value[33,34]
      value[3]: Comma[36,37] value=","
      value[4]: Whitespace[37,38] value=" "
      value[5]: Dimension[38,41] name="px" value=2 integer name[39,41] value[38,39]
      value[6]: Whitespace[41,42] value=" "
      value[7]: Dimension[42,45] name="px" value=1 integer name[43,45] value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-background-size:
    1px 2px,
    2px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-background-size:1px 2px,2px 1px}
```

## prints {"mode":"copy"}: code

```
a { -webkit-background-size: 1px 2px, 2px 1px; }
```
