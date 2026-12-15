## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] ident[18,21] whitespace[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="background" name[2,12] value[13,25]
      value[0]: Ident[13,17] value="left"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,21] value="top"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: left top red;
}

```

## prints {"mode":"minify"}: code

```
a{background:red}
```

## prints {"mode":"copy"}: code

```
a{background:left top red}
```
