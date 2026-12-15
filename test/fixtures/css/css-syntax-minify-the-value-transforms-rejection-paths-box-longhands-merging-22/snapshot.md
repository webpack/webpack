## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] ident[14,19] semicolon[19,20] ident[20,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="outline" name[2,9] value[10,19]
      value[0]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,19] value="solid"
    declarations[1]: Declaration[20,37] name="outline-color" name[20,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  outline: 1px solid;
  outline-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{outline:1px solid red}
```

## prints {"mode":"copy"}: code

```
a{outline:1px solid;outline-color:red}
```
