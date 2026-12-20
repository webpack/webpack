## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="width" name[4,9] value[11,21]
      value: Function[11,21] name="abs" name[11,14]
        value: Dimension[15,20] name="px" value=-10 integer name[18,20] value[15,18]
```

## prints {"mode":"beautify"}: code

```
a {
  width: abs(-10px);
}

```

## prints {"mode":"minify"}: code

```
a{width:10px}
```

## prints {"mode":"copy"}: code

```
a { width: abs(-10px); }
```
