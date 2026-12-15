## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-square-bracket[6,7] whitespace[7,8] ident[8,9] whitespace[9,11] ident[11,12] whitespace[12,13] right-square-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="--x" name[2,5] value[6,14]
      value: SimpleBlock[6,14] value="["
        value[0]: Whitespace[7,8] value=" "
        value[1]: Ident[8,9] value="a"
        value[2]: Whitespace[9,11] value="  "
        value[3]: Ident[11,12] value="b"
        value[4]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: [ a  b ];
}

```

## prints {"mode":"minify"}: code

```
a{--x:[a b]}
```

## prints {"mode":"copy"}: code

```
a{--x:[ a  b ]}
```
