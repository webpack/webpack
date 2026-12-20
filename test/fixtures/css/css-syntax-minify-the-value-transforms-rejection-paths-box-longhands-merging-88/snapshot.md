## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] dimension[30,33|30,31|31,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,23] value="-moz-range-thumb"
    declarations: Declaration[24,33] name="width" name[24,29] value[30,33]
      value: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
```

## prints {"mode":"beautify"}: code

```
input::-moz-range-thumb {
  width: 1px;
}

```

## prints {"mode":"minify"}: code

```
input::-moz-range-thumb{width:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
input::-moz-range-thumb{width:1px}
```

## prints {"mode":"copy"}: code

```
input::-moz-range-thumb{width:1px}
```
