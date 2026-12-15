## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,28] whitespace[28,29] ident[29,34] comma[34,35] whitespace[35,36] number[36,37]integer whitespace[37,38] dimension[38,42|38,40|40,42]integer semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="background-position" name[4,23] value[25,42]
      value[0]: Ident[25,28] value="top"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Ident[29,34] value="right"
      value[3]: Comma[34,35] value=","
      value[4]: Whitespace[35,36] value=" "
      value[5]: Number[36,37] value=0 integer value[36,37]
      value[6]: Whitespace[37,38] value=" "
      value[7]: Dimension[38,42] name="px" value=10 integer name[40,42] value[38,40]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position:
    top right,
    0 10px;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:100%0%,0 10px}
```

## prints {"mode":"copy"}: code

```
a { background-position: top right, 0 10px; }
```
