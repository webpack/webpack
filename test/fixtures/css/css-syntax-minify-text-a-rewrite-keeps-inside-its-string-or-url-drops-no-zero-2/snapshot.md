## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] function[13,25|13,24] dimension[25,28|25,26|26,28]integer comma[28,29] dimension[29,32|29,30|30,32]integer comma[32,33] dimension[33,36|33,34|34,36]integer right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,37] name="transform" name[3,12] value[13,37]
      value: Function[13,37] name="translate3d" name[13,24]
        value[0]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
        value[1]: Comma[28,29] value=","
        value[2]: Dimension[29,32] name="px" value=0 integer name[30,32] value[29,30]
        value[3]: Comma[32,33] value=","
        value[4]: Dimension[33,36] name="px" value=2 integer name[34,36] value[33,34]
```

## prints {"mode":"beautify"}: code

```
.b {
  transform: translate3d(1px, 0px, 2px);
}

```

## prints {"mode":"minify"}: code

```
.b{transform:translate3d(1px,0,2px)}
```

## prints {"mode":"copy"}: code

```
.b{transform:translate3d(1px,0px,2px)}
```
