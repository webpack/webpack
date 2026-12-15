## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] number[16,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="translate" name[2,11] value[12,17]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Number[16,17] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  translate: 1px 0;
}

```

## prints {"mode":"minify"}: code

```
a{translate:1px}
```

## prints {"mode":"copy"}: code

```
a{translate:1px 0}
```
