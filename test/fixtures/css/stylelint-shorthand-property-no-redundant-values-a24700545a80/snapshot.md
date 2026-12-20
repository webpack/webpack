## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] comment[23,32|25,30|23,25]/* whitespace[32,33] dimension[33,36|33,34|34,36]integer whitespace[36,37] delim[37,38] whitespace[38,39] dimension[39,42|39,40|40,42]integer whitespace[42,43] dimension[43,46|43,44|44,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,46] name="border-radius" name[4,17] value[19,46]
      value[0]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Whitespace[32,33] value=" "
      value[3]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
      value[4]: Whitespace[36,37] value=" "
      value[5]: Delim[37,38] value="/"
      value[6]: Whitespace[38,39] value=" "
      value[7]: Dimension[39,42] name="px" value=2 integer name[40,42] value[39,40]
      value[8]: Whitespace[42,43] value=" "
      value[9]: Dimension[43,46] name="px" value=2 integer name[44,46] value[43,44]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 1px /* foo */ 1px / 2px 2px;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1px/2px}
```

## prints {"mode":"copy"}: code

```
a { border-radius: 1px /* foo */ 1px / 2px 2px; }
```
