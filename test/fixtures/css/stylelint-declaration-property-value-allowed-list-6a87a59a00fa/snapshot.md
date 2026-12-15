## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] ident[22,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="background-color" name[4,20] value[22,27]
      value: Ident[22,27] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  background-color: green;
}

```

## prints {"mode":"minify"}: code

```
a{background-color:green}
```

## prints {"mode":"copy"}: code

```
a { background-color: green; }
```
