## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] dimension[34,37|34,35|35,37]integer right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[27,38]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,27] value="-webkit-slider-thumb"
    declarations: Declaration[28,37] name="width" name[28,33] value[34,37]
      value: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
```

## prints {"mode":"beautify"}: code

```
input::-webkit-slider-thumb {
  width: 1px;
}

```

## prints {"mode":"minify"}: code

```
input::-webkit-slider-thumb{width:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
input::-webkit-slider-thumb{width:1px}
```

## prints {"mode":"copy"}: code

```
input::-webkit-slider-thumb{width:1px}
```
