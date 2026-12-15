## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,24] whitespace[24,25] ident[25,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="background" name[2,12] value[13,29]
      value[0]: Ident[13,24] value="transparent"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,29] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  background: transparent none;
}

```

## prints {"mode":"minify"}: code

```
a{background:none}
```

## prints {"mode":"copy"}: code

```
a{background:transparent none}
```
