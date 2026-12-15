## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] function[23,28|23,27] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="overflow-clip-margin" name[2,22] value[23,32]
      value: Function[23,32] name="calc" name[23,27]
        value: Dimension[28,31] name="px" value=5 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  overflow-clip-margin: calc(5px);
}

```

## prints {"mode":"minify"}: code

```
a{overflow-clip-margin:calc(5px)}
```

## prints {"mode":"copy"}: code

```
a{overflow-clip-margin:calc(5px)}
```
