## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] colon[6,7] colon[7,8] ident[8,13] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,14] name="not" name[2,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Colon[7,8] value=":"
      value[2]: Ident[8,13] value="hover"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
a:not(::hover) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:not(::hover){color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a:not(::hover){color:red}
```

## prints {"mode":"copy"}: code

```
a:not(::hover){color:red}
```
