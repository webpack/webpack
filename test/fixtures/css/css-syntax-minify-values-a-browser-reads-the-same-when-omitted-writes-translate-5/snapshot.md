## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] number[16,17]integer whitespace[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="translate" name[2,11] value[12,19]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Number[16,17] value=0 integer value[16,17]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Number[18,19] value=0 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  translate: 1px 0 0;
}

```

## prints {"mode":"minify"}: code

```
a{translate:1px}
```

## prints {"mode":"copy"}: code

```
a{translate:1px 0 0}
```
