## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,17] semicolon[17,18] whitespace[18,21] ident[21,27] colon[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer semicolon[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,17] name="--foo" name[6,11] value[13,17]
      value: Ident[13,17] value="pink"
    declarations[1]: Declaration[21,32] name="bottom" name[21,27] value[29,32]
      value: Dimension[29,32] name="px" value=5 integer name[30,32] value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: pink;
  bottom: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:pink;bottom:5px}
```

## prints {"mode":"copy"}: code

```
a {
  --foo: pink;
  bottom: 5px;}
```
