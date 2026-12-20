## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] number[9,10]integer whitespace[10,11] dimension[11,14|11,12|12,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="flex" name[2,6] value[7,14]
      value[0]: Number[7,8] value=3 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Number[9,10] value=1 integer value[9,10]
      value[3]: Whitespace[10,11] value=" "
      value[4]: Dimension[11,14] name="px" value=0 integer name[12,14] value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 3 1 0px;
}

```

## prints {"mode":"minify"}: code

```
a{flex:3 0px}
```

## prints {"mode":"copy"}: code

```
a{flex:3 1 0px}
```
