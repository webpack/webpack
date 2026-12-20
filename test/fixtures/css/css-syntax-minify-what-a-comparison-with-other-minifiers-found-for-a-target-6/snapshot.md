## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,11|8,9|9,11]integer semicolon[11,12] ident[12,17] colon[17,18] string[18,24|19,23] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="width" name[2,7] value[8,11]
      value: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
    declarations[1]: Declaration[12,24] name="width" name[12,17] value[18,24]
      value: String[18,24] value="var(" value[19,23]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1px;
  width: "var(";
}

```

## prints {"mode":"minify"}: code

```
a{width:1px;width:"var("}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{width:1px;width:"var("}
```

## prints {"mode":"copy"}: code

```
a{width:1px;width:"var("}
```
