## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,21|18,19|19,21]integer dimension[21,33|21,23|23,33]integer right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="padding" name[4,11] value[13,34]
      value: Function[13,34] name="calc" name[13,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Dimension[21,33] name="px-3px-4px" value=2 integer name[23,33] value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1px +2px-3px-4px);
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(1px 2px-3px-4px)}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(1px+2px-3px-4px); }
```
