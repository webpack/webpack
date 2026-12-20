## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] whitespace[14,15] dimension[15,19|15,17|17,19]integer right-parenthesis[19,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="top" name[4,7] value[9,20]
      value: Function[9,20] name="calc" name[9,13]
        value[0]: Whitespace[14,15] value="\t"
        value[1]: Dimension[15,19] name="px" value=1 integer name[17,19] value[15,17]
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
a { top: calc(	+1px); }
```
