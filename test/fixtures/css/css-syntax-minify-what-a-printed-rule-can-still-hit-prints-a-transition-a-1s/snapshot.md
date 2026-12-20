## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,14] whitespace[14,15] dimension[15,17|15,16|16,17]integer semicolon[17,18] ident[18,42] colon[42,43] dimension[43,45|43,44|44,45]integer right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="transition" name[2,12] value[13,17]
      value[0]: Ident[13,14] value="a"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,17] name="s" value=1 integer name[16,17] value[15,16]
    declarations[1]: Declaration[18,45] name="-webkit-transition-delay" name[18,42] value[43,45]
      value: Dimension[43,45] name="s" value=2 integer name[44,45] value[43,44]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: a 1s;
  -webkit-transition-delay: 2s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:a 1s;-webkit-transition-delay:2s}
```

## prints {"mode":"copy"}: code

```
a{transition:a 1s;-webkit-transition-delay:2s}
```
