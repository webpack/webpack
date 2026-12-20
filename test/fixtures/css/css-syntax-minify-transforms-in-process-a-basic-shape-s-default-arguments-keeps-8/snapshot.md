## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,17|12,16] dimension[17,20|17,18|18,20]integer whitespace[20,21] dimension[21,24|21,22|22,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] dimension[29,32|29,30|30,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="clip-path" name[2,11] value[12,33]
      value: Function[12,33] name="rect" name[12,16]
        value[0]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
        value[3]: Whitespace[24,25] value=" "
        value[4]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
        value[5]: Whitespace[28,29] value=" "
        value[6]: Dimension[29,32] name="px" value=2 integer name[30,32] value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: rect(1px 2px 1px 2px);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:rect(1px 2px 1px 2px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:rect(1px 2px 1px 2px)}
```
