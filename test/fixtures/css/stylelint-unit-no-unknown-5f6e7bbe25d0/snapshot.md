## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,19|11,18] dimension[19,21|19,20|20,21]integer right-parenthesis[21,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="width" name[4,9] value[11,22]
      value: Function[11,22] name="my-func" name[11,18]
        value: Dimension[19,21] name="x" value=1 integer name[20,21] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  width: my-func(1x);
}

```

## prints {"mode":"minify"}: code

```
a{width:my-func(1x)}
```

## prints {"mode":"copy"}: code

```
a { width: my-func(1x); }
```
