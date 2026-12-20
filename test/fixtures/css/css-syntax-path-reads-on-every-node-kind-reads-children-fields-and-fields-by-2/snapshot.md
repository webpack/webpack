## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer semicolon[5,6] ident[6,7] colon[7,8] number[8,9]integer semicolon[9,10] ident[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
    declarations[1]: Declaration[6,9] name="c" name[6,7] value[8,9]
      value: Number[8,9] value=2 integer value[8,9]
    rules: QualifiedRule[10,13] block[11,13]
      prelude: Ident[10,11] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  b: 1;
  c: 2;
  d {
  }
}

```

## prints {"mode":"minify"}: code

```
a{b:1;c:2}
```

## prints {"visit":{"fixture":"walk"}}: visits

```
["visitors","Declaration","QualifiedRule"]
["QualifiedRule",[".index",[],0]]
["Declaration",[".index",[],0]]
["Declaration",[".index",[],1]]
["QualifiedRule",[".index",[],0]]
```

## prints {"mode":"copy"}: code

```
a{b:1;c:2;d{}}
```
