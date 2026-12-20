## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer whitespace[10,11] dimension[11,15|11,13|13,15]integer right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="margin" name[2,8] value[9,15]
      value[0]: Number[9,10] value=0 integer value[9,10]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Dimension[11,15] name="px" value=-2 integer name[13,15] value[11,13]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 -2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0-2px}
```

## prints {"mode":"copy"}: code

```
a{margin:0 -2px}
```
