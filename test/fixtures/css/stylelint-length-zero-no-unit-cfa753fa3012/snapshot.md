## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] function[27,34|27,33] number[34,36]integer comma[36,37] whitespace[37,38] dimension[38,41|38,39|39,41]integer right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="grid-template-columns" name[4,25] value[27,42]
      value: Function[27,42] name="repeat" name[27,33]
        value[0]: Number[34,36] value=10 integer value[34,36]
        value[1]: Comma[36,37] value=","
        value[2]: Whitespace[37,38] value=" "
        value[3]: Dimension[38,41] name="fr" value=0 integer name[39,41] value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-columns: repeat(10, 0fr);
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-columns:repeat(10,0fr)}
```

## prints {"mode":"copy"}: code

```
a { grid-template-columns: repeat(10, 0fr); }
```
