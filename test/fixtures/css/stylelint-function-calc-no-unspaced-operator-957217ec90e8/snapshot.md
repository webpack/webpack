## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,18|14,16|16,18]integer right-parenthesis[18,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="top" name[4,7] value[9,19]
      value: Function[9,19] name="calc" name[9,13]
        value: Dimension[14,18] name="px" value=1 integer name[16,18] value[14,16]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(+1px);
}

```

## prints {"mode":"minify"}: code

```
a{top:1px}
```

## prints {"mode":"copy"}: code

```
a { top: calc(+1px); }
```
