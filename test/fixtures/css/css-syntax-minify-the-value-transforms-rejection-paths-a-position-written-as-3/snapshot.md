## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,28] whitespace[28,29] ident[29,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="background-position" name[2,21] value[22,35]
      value[0]: Ident[22,28] value="center"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Ident[29,35] value="bottom"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: center bottom;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:bottom}
```

## prints {"mode":"copy"}: code

```
a{background-position:center bottom}
```
