## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,13] whitespace[13,14] ident[14,19] whitespace[19,20] ident[20,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="font" name[2,6] value[7,25]
      value[0]: Ident[7,13] value="normal"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,19] value="small"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Ident[20,25] value="Arial"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal small Arial;
}

```

## prints {"mode":"minify"}: code

```
a{font:normal small Arial}
```

## prints {"mode":"copy"}: code

```
a{font:normal small Arial}
```
