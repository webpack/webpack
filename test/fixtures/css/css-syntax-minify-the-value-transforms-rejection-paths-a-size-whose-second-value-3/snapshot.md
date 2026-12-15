## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] ident[16,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="mask-size" name[2,11] value[12,20]
      value[0]: Dimension[12,15] name="px" value=3 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,20] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  mask-size: 3px auto;
}

```

## prints {"mode":"minify"}: code

```
a{mask-size:3px}
```

## prints {"mode":"copy"}: code

```
a{mask-size:3px auto}
```
