## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,19|15,18] dimension[19,22|19,20|20,22]integer right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="transform" name[4,13] value[15,23]
      value: Function[15,23] name="bar" name[15,18]
        value: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: bar(1px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:bar(1px)}
```

## prints {"mode":"copy"}: code

```
a { transform: bar(1px); }
```
