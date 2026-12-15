## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] whitespace[6,7] dimension[7,10|7,8|8,10]integer whitespace[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="--x" name[2,5] value[7,14]
      value[0]: Dimension[7,10] name="px" value=1 integer name[8,10] value[7,8]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Dimension[11,14] name="px" value=2 integer name[12,14] value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1px 2px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{--x: 1px 2px }
```
