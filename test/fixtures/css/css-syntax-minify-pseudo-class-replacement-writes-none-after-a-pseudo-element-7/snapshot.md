## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] function[3,11|3,10] ident[11,12] right-parenthesis[12,13] colon[13,14] ident[14,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,13] name="slotted" name[3,10]
      value: Ident[11,12] value="b"
    prelude[4]: Colon[13,14] value=":"
    prelude[5]: Ident[14,19] value="hover"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
a::slotted(b):hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a::slotted(b):hover{color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a::slotted(b):hover{color:red}
```

## prints {"mode":"copy"}: code

```
a::slotted(b):hover{color:red}
```
