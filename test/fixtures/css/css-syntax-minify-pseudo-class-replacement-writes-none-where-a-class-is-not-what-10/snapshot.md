## tokenizes: tokens

```
delim[0,1] ident[1,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[6,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="hover"
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
.hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.hover{color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
.hover{color:red}
```

## prints {"mode":"copy"}: code

```
.hover{color:red}
```
