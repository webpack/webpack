## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,16|12,14|14,16]integer whitespace[16,17] ident[17,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="margin" name[4,10] value[12,22]
      value[0]: Dimension[12,16] name="px" value=10 integer name[14,16] value[12,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,22] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 10px --foo;
}

```

## prints {"mode":"minify"}: code

```
a{margin:10px --foo}
```

## prints {"mode":"copy"}: code

```
a { margin: 10px --foo; }
```
