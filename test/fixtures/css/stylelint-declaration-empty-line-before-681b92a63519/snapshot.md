## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] at-keyword[4,12|5,12] whitespace[12,13] delim[13,14] ident[14,19] semicolon[19,20] whitespace[20,22] ident[22,25] colon[25,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    rules: AtRule[4,19] name="extends" name[5,12]
      prelude[0]: Whitespace[12,13] value=" "
      prelude[1]: Delim[13,14] value="."
      prelude[2]: Ident[14,19] value="class"
    declarations: Declaration[22,31] name="top" name[22,25] value[27,31]
      value: Dimension[27,31] name="px" value=15 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  @extends .class;
  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{@extends .class;top:15px}
```

## prints {"mode":"copy"}: code

```
a{
 @extends .class;
 top: 15px;
}
```
