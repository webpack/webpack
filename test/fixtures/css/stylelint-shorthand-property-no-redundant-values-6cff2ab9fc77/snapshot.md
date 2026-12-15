## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,22] whitespace[22,23] ident[23,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="list-style" name[4,14] value[16,30]
      value[0]: Ident[16,22] value="square"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,30] value="outside"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style: square outside;
}

```

## prints {"mode":"minify"}: code

```
a{list-style:square}
```

## prints {"mode":"copy"}: code

```
a { list-style: square outside; }
```
