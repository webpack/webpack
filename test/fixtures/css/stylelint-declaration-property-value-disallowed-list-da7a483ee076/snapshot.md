## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="text-transform" name[4,18] value[20,29]
      value: Ident[20,29] value="lowercase"
```

## prints {"mode":"beautify"}: code

```
a {
  text-transform: lowercase;
}

```

## prints {"mode":"minify"}: code

```
a{text-transform:lowercase}
```

## prints {"mode":"copy"}: code

```
a { text-transform: lowercase; }
```
