## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] colon[7,8] ident[8,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[21,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Ident[8,21] value="focus-visible"
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
a:hover:focus-visible {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:hover:focus-visible{color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a.hovered.focus-visible{color:red}
```

## prints {"mode":"copy"}: code

```
a:hover:focus-visible{color:red}
```
