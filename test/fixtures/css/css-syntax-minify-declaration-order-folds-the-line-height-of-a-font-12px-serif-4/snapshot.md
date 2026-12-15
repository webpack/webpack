## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer delim[11,12] percentage[12,16|12,15]integer ident[16,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="font" name[2,6] value[7,21]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Delim[11,12] value="/"
      value[2]: Percentage[12,16] value=120 integer value[12,15]
      value[3]: Ident[16,21] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font: 12px/120%serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:12px/120%serif}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:12px/120%serif}
```

## prints {"mode":"copy"}: code

```
a{font:12px/120%serif}
```
