## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,27] colon[27,28] number[28,29]integer semicolon[29,30] ident[30,42] colon[42,43] dimension[43,46|43,44|44,46]integer semicolon[46,47] ident[47,60] colon[60,61] dimension[61,64|61,62|62,64]integer semicolon[64,65] ident[65,76] colon[76,77] dimension[77,80|77,78|78,80]integer right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: QualifiedRule[0,81] block[1,81]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,29] name="margin-foo" name[17,27] value[28,29]
      value: Number[28,29] value=1 integer value[28,29]
    declarations[2]: Declaration[30,46] name="margin-right" name[30,42] value[43,46]
      value: Dimension[43,46] name="px" value=1 integer name[44,46] value[43,44]
    declarations[3]: Declaration[47,64] name="margin-bottom" name[47,60] value[61,64]
      value: Dimension[61,64] name="px" value=1 integer name[62,64] value[61,62]
    declarations[4]: Declaration[65,80] name="margin-left" name[65,76] value[77,80]
      value: Dimension[77,80] name="px" value=1 integer name[78,80] value[77,78]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin-foo: 1;
  margin-right: 1px;
  margin-bottom: 1px;
  margin-left: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:1px;margin-foo:1;margin-right:1px;margin-bottom:1px;margin-left:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{margin-top:1px;margin-foo:1;margin-right:1px;margin-bottom:1px;margin-left:1px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin-foo:1;margin-right:1px;margin-bottom:1px;margin-left:1px}
```
