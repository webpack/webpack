## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] dimension[14,24|14,15|15,24]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="top" name[4,7] value[9,25]
      value: Function[9,25] name="calc" name[9,13]
        value: Dimension[14,24] name="--6px-7px" value=5 integer name[15,24] value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(5--6px-7px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(5--6px-7px)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(5--6px-7px); }
```
