## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,19] whitespace[19,20] ident[20,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="display" name[4,11] value[13,29]
      value[0]: Ident[13,19] value="run-in"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,29] value="flow-root"
```

## prints {"mode":"beautify"}: code

```
a {
  display: run-in flow-root;
}

```

## prints {"mode":"minify"}: code

```
a{display:run-in flow-root}
```

## prints {"mode":"copy"}: code

```
a { display: run-in flow-root; }
```
