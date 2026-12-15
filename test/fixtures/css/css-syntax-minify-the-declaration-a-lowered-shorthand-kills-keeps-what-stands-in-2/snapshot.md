## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,12|8,10|10,12]integer semicolon[12,13] ident[13,18] colon[18,19] dimension[19,23|19,21|21,23]integer whitespace[23,24] dimension[24,28|24,26|26,28]integer whitespace[28,29] dimension[29,33|29,31|31,33]integer whitespace[33,34] dimension[34,38|34,36|36,38]integer right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="inset" name[2,7] value[8,12]
      value: Dimension[8,12] name="px" value=10 integer name[10,12] value[8,10]
    declarations[1]: Declaration[13,38] name="inset" name[13,18] value[19,38]
      value[0]: Dimension[19,23] name="px" value=10 integer name[21,23] value[19,21]
      value[1]: Whitespace[23,24] value=" "
      value[2]: Dimension[24,28] name="px" value=20 integer name[26,28] value[24,26]
      value[3]: Whitespace[28,29] value=" "
      value[4]: Dimension[29,33] name="px" value=30 integer name[31,33] value[29,31]
      value[5]: Whitespace[33,34] value=" "
      value[6]: Dimension[34,38] name="px" value=40 integer name[36,38] value[34,36]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: 10px;
  inset: 10px 20px 30px 40px;
}

```

## prints {"mode":"minify"}: code

```
a{inset:10px;inset:10px 20px 30px 40px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a{top:10px;right:10px;bottom:10px;left:10px;top:10px;right:20px;bottom:30px;left:40px}
```

## prints {"mode":"copy"}: code

```
a{inset:10px;inset:10px 20px 30px 40px}
```
