## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer whitespace[31,32] ident[32,35] whitespace[35,36] dimension[36,40|36,38|38,40]integer right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="background-position" name[2,21] value[22,40]
      value[0]: Ident[22,26] value="left"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,31] name="px" value=10 integer name[29,31] value[27,29]
      value[3]: Whitespace[31,32] value=" "
      value[4]: Ident[32,35] value="top"
      value[5]: Whitespace[35,36] value=" "
      value[6]: Dimension[36,40] name="px" value=20 integer name[38,40] value[36,38]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: left 10px top 20px;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:left 10px top 20px}
```

## prints {"mode":"copy"}: code

```
a{background-position:left 10px top 20px}
```
