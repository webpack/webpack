## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,21|9,20] number[21,22]integer whitespace[22,23] number[23,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] ident[29,32] right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="filter" name[2,8] value[9,33]
      value: Function[9,33] name="drop-shadow" name[9,20]
        value[0]: Number[21,22] value=0 integer value[21,22]
        value[1]: Whitespace[22,23] value=" "
        value[2]: Number[23,24] value=0 integer value[23,24]
        value[3]: Whitespace[24,25] value=" "
        value[4]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
        value[5]: Whitespace[28,29] value=" "
        value[6]: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  filter: drop-shadow(0 0 1px red);
}

```

## prints {"mode":"minify"}: code

```
a{filter:drop-shadow(0 0 1px red)}
```

## prints {"mode":"copy"}: code

```
a{filter:drop-shadow(0 0 1px red)}
```
