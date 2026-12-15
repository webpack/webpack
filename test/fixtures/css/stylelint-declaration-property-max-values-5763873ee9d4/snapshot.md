## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] comment[16,25|18,23|16,18]/* semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="margin" name[4,10] value[12,15]
      value: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px /* 3px */;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px}
```

## prints {"mode":"copy"}: code

```
a { margin: 1px /* 3px */; }
```
