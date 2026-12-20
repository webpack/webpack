## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] ident[19,23] semicolon[23,24] ident[24,42] colon[42,43] dimension[43,46|43,44|44,46]integer semicolon[46,47] ident[47,66] colon[66,67] ident[67,71] semicolon[71,72] ident[72,89] colon[89,90] dimension[90,93|90,91|91,93]integer right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules: QualifiedRule[0,94] block[1,94]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="border-top-width" name[2,18] value[19,23]
      value: Ident[19,23] value="thin"
    declarations[1]: Declaration[24,46] name="border-right-width" name[24,42] value[43,46]
      value: Dimension[43,46] name="px" value=1 integer name[44,46] value[43,44]
    declarations[2]: Declaration[47,71] name="border-bottom-width" name[47,66] value[67,71]
      value: Ident[67,71] value="thin"
    declarations[3]: Declaration[72,93] name="border-left-width" name[72,89] value[90,93]
      value: Dimension[90,93] name="px" value=1 integer name[91,93] value[90,91]
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: thin;
  border-right-width: 1px;
  border-bottom-width: thin;
  border-left-width: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{border-width:thin 1px}
```

## prints {"mode":"copy"}: code

```
a{border-top-width:thin;border-right-width:1px;border-bottom-width:thin;border-left-width:1px}
```
