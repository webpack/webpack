## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,13] whitespace[13,14] ident[14,20] whitespace[20,21] ident[21,27] whitespace[27,28] ident[28,34] whitespace[34,35] ident[35,41] whitespace[41,42] dimension[42,46|42,44|44,46]integer whitespace[46,47] ident[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,48] name="font" name[2,6] value[7,48]
      value[0]: Ident[7,13] value="normal"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,20] value="normal"
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,27] value="normal"
      value[5]: Whitespace[27,28] value=" "
      value[6]: Ident[28,34] value="normal"
      value[7]: Whitespace[34,35] value=" "
      value[8]: Ident[35,41] value="normal"
      value[9]: Whitespace[41,42] value=" "
      value[10]: Dimension[42,46] name="px" value=12 integer name[44,46] value[42,44]
      value[11]: Whitespace[46,47] value=" "
      value[12]: Ident[47,48] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal normal normal normal normal 12px x;
}

```

## prints {"mode":"minify"}: code

```
a{font:normal normal normal normal normal 12px x}
```

## prints {"mode":"copy"}: code

```
a{font:normal normal normal normal normal 12px x}
```
