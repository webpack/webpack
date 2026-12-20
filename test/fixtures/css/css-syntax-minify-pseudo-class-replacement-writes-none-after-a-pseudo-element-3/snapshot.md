## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] colon[9,10] ident[10,15] whitespace[15,16] ident[16,17] colon[17,18] ident[18,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Colon[9,10] value=":"
    prelude[5]: Ident[10,15] value="hover"
    prelude[6]: Whitespace[15,16] value=" "
    prelude[7]: Ident[16,17] value="b"
    prelude[8]: Colon[17,18] value=":"
    prelude[9]: Ident[18,23] value="hover"
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
a::before:hover b:hover {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:before:hover b:hover{color:red}
```

## prints {"mode":"minify","pseudoClasses":{"focus-visible":"focus-visible","hover":"hovered"}}: code

```
a:before:hover b.hovered{color:red}
```

## prints {"mode":"copy"}: code

```
a::before:hover b:hover{color:red}
```
