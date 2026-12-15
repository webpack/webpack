## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] function[3,8|3,7] ident[8,13] right-parenthesis[13,14] colon[14,15] ident[15,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,14] name="part" name[3,7]
      value: Ident[8,13] value="label"
    prelude[4]: Colon[14,15] value=":"
    prelude[5]: Ident[15,20] value="hover"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
a::part(label):hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a::part(label):hover{color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a::part(label):hover{color:red}
```

## prints {"mode":"copy"}: code

```
a::part(label):hover{color:red}
```
