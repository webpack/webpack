## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,27] colon[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer whitespace[32,35] dimension[35,38|35,36|36,38]integer whitespace[38,39] comma[39,40] whitespace[40,43] dimension[43,46|43,44|44,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="-webkit-background-size" name[4,27] value[29,46]
      value[0]: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
      value[1]: Whitespace[32,35] value="   "
      value[2]: Dimension[35,38] name="px" value=2 integer name[36,38] value[35,36]
      value[3]: Whitespace[38,39] value=" "
      value[4]: Comma[39,40] value=","
      value[5]: Whitespace[40,43] value="   "
      value[6]: Dimension[43,46] name="px" value=1 integer name[44,46] value[43,44]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-background-size:
    1px 2px,
    1px;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-background-size:1px 2px,1px}
```

## prints {"mode":"copy"}: code

```
a { -webkit-background-size: 1px   2px ,   1px; }
```
