## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,14|12,13|13,14]integer whitespace[14,15] dimension[15,17|15,16|16,17]integer whitespace[17,18] dimension[18,20|18,19|19,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="animation" name[2,11] value[12,20]
      value[0]: Dimension[12,14] name="s" value=0 integer name[13,14] value[12,13]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,17] name="s" value=0 integer name[16,17] value[15,16]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Dimension[18,20] name="s" value=0 integer name[19,20] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 0s 0s 0s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:0s 0s 0s}
```

## prints {"mode":"copy"}: code

```
a{animation:0s 0s 0s}
```
