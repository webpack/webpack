## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="hover"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
a::hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a::hover{color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a::hover{color:red}
```

## prints {"mode":"copy"}: code

```
a::hover{color:red}
```
