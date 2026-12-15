## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,10] whitespace[10,11] function[11,16|11,15] dimension[16,19|16,17|17,19]integer right-parenthesis[19,20] whitespace[20,21] ident[21,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="p" name[2,3] value[4,26]
      value[0]: Ident[4,10] value="normal"
      value[1]: Whitespace[10,11] value=" "
      value[2]: Function[11,20] name="calc" name[11,15]
        value: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,26] value="small"
```

## prints {"mode":"beautify"}: code

```
a {
  p: normal calc(1px) small;
}

```

## prints {"mode":"minify"}: code

```
a{p:normal 1px small}
```

## prints {"mode":"copy"}: code

```
a{p:normal calc(1px) small}
```
