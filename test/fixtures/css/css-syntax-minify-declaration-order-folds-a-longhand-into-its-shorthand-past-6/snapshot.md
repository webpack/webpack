## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,30] colon[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] ident[35,46] colon[46,47] dimension[47,50|47,48|48,50]integer right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[11,34] name="margin-inline-start" name[11,30] value[31,34]
      value: Dimension[31,34] name="px" value=2 integer name[32,34] value[31,32]
    declarations[2]: Declaration[35,50] name="margin-left" name[35,46] value[47,50]
      value: Dimension[47,50] name="px" value=3 integer name[48,50] value[47,48]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0;
  margin-inline-start: 2px;
  margin-left: 3px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0;margin-inline-start:2px;margin-left:3px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{margin:0;margin-inline-start:2px;margin-left:3px}
```

## prints {"mode":"copy"}: code

```
a{margin:0;margin-inline-start:2px;margin-left:3px}
```
