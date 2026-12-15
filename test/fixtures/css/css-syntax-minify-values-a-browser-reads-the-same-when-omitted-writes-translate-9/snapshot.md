## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] number[20,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="translate" name[2,11] value[12,21]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Dimension[16,19] name="px" value=2 integer name[17,19] value[16,17]
      value[3]: Whitespace[19,20] value=" "
      value[4]: Number[20,21] value=0 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  translate: 1px 2px 0;
}

```

## prints {"mode":"minify"}: code

```
a{translate:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{translate:1px 2px 0}
```
