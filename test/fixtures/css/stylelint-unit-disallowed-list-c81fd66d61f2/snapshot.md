## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,26|15,25] dimension[26,31|26,29|29,31]integer right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="transform" name[4,13] value[15,32]
      value: Function[15,32] name="translateX" name[15,25]
        value: Dimension[26,31] name="px" value=100 integer name[29,31] value[26,29]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translateX(100px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(100px)}
```

## prints {"mode":"copy"}: code

```
a { transform: translateX(100px) }
```
