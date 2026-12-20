## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,29] colon[29,30] whitespace[30,31] ident[31,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="animation-timing-function" name[4,29] value[31,42]
      value: Ident[31,42] value="ease-in-out"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-timing-function: ease-in-out;
}

```

## prints {"mode":"minify"}: code

```
a{animation-timing-function:ease-in-out}
```

## prints {"mode":"copy"}: code

```
a { animation-timing-function: ease-in-out; }
```
