## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,8] colon[8,9] ident[9,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,8] value="before"
    prelude[3]: Colon[8,9] value=":"
    prelude[4]: Ident[9,14] value="hover"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
a:before:hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:before:hover{color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a:before:hover{color:red}
```

## prints {"mode":"copy"}: code

```
a:before:hover{color:red}
```
