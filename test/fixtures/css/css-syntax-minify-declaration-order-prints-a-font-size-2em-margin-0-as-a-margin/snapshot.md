## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,15|12,13|13,15]integer semicolon[15,16] ident[16,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="font-size" name[2,11] value[12,15]
      value: Dimension[12,15] name="em" value=2 integer name[13,15] value[12,13]
    declarations[1]: Declaration[16,24] name="margin" name[16,22] value[23,24]
      value: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: 2em;
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0;font-size:2em}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{margin:0;font-size:2em}
```

## prints {"mode":"copy"}: code

```
a{font-size:2em;margin:0}
```
