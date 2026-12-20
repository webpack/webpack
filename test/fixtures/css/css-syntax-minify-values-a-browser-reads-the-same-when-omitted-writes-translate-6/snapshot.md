## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] number[16,17]integer whitespace[17,18] dimension[18,21|18,19|19,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="translate" name[2,11] value[12,21]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Number[16,17] value=0 integer value[16,17]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Dimension[18,21] name="px" value=2 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  translate: 1px 0 2px;
}

```

## prints {"mode":"minify"}: code

```
a{translate:1px 0 2px}
```

## prints {"mode":"copy"}: code

```
a{translate:1px 0 2px}
```
