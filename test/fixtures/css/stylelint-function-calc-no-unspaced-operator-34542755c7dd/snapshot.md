## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] whitespace[14,18] dimension[18,22|18,20|20,22]integer right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="top" name[4,7] value[9,23]
      value: Function[9,23] name="calc" name[9,13]
        value[0]: Whitespace[14,18] value="    "
        value[1]: Dimension[18,22] name="px" value=1 integer name[20,22] value[18,20]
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
a { top: calc(    +1px); }
```
