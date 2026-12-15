## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] whitespace[11,12] ident[12,17] whitespace[17,18] ident[18,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="font" name[2,6] value[7,23]
      value[0]: Ident[7,11] value="bold"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Ident[12,17] value="small"
      value[3]: Whitespace[17,18] value=" "
      value[4]: Ident[18,23] value="Arial"
```

## prints {"mode":"beautify"}: code

```
a {
  font: bold small Arial;
}

```

## prints {"mode":"minify"}: code

```
a{font:700 small Arial}
```

## prints {"mode":"copy"}: code

```
a{font:bold small Arial}
```
