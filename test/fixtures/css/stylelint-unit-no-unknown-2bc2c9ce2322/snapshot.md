## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] number[10,11]integer whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] ident[16,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="flex" name[4,8] value[10,20]
      value[0]: Number[10,11] value=0 integer value[10,11]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Dimension[12,15] name="r9" value=9 integer name[13,15] value[12,13]
      value[3]: Whitespace[15,16] value=" "
      value[4]: Ident[16,20] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 0 9r9 auto;
}

```

## prints {"mode":"minify"}: code

```
a{flex:0 9r9 auto}
```

## prints {"mode":"copy"}: code

```
a { flex: 0 9r9 auto; }
```
