## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer semicolon[19,20] ident[20,33] colon[33,34] ident[34,40] semicolon[40,41] ident[41,54] colon[54,55] function[55,59|55,58] ident[59,62] right-parenthesis[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[1,64]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="outline-width" name[2,15] value[16,19]
      value: Dimension[16,19] name="px" value=3 integer name[17,19] value[16,17]
    declarations[1]: Declaration[20,40] name="outline-style" name[20,33] value[34,40]
      value: Ident[34,40] value="dashed"
    declarations[2]: Declaration[41,63] name="outline-color" name[41,54] value[55,63]
      value: Function[55,63] name="var" name[55,58]
        value: Ident[59,62] value="--c"
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: 3px;
  outline-style: dashed;
  outline-color: var(--c);
}

```

## prints {"mode":"minify"}: code

```
a{outline-width:3px;outline-style:dashed;outline-color:var(--c)}
```

## prints {"mode":"copy"}: code

```
a{outline-width:3px;outline-style:dashed;outline-color:var(--c)}
```
