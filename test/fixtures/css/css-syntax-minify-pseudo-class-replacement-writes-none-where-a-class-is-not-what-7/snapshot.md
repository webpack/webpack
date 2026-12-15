## tokenizes: tokens

```
ident[0,1] colon[1,2] comment[2,7|4,5|2,4]/* ident[7,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[7,12] value="hover"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
a:/*c*/hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:hover{color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a.hovered{color:red}
```

## prints {"mode":"copy"}: code

```
a:/*c*/hover{color:red}
```
