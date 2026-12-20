## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer whitespace[9,10] dimension[10,14|10,12|12,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="inset" name[2,7] value[8,14]
      value[0]: Number[8,9] value=0 integer value[8,9]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Dimension[10,14] name="px" value=-2 integer name[12,14] value[10,12]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: 0 -2px;
}

```

## prints {"mode":"minify"}: code

```
a{inset:0-2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a{top:0;right:-2px;bottom:0;left:-2px}
```

## prints {"mode":"copy"}: code

```
a{inset:0 -2px}
```
