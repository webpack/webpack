## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] ident[18,23] semicolon[23,24] ident[24,41] colon[41,42] function[42,46|42,45] ident[46,49] right-parenthesis[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="border-left" name[2,13] value[14,23]
      value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,23] value="solid"
    declarations[1]: Declaration[24,50] name="border-left-color" name[24,41] value[42,50]
      value: Function[42,50] name="var" name[42,45]
        value: Ident[46,49] value="--a"
```

## prints {"mode":"beautify"}: code

```
a {
  border-left: 1px solid;
  border-left-color: var(--a);
}

```

## prints {"mode":"minify"}: code

```
a{border-left:1px solid;border-left-color:var(--a)}
```

## prints {"mode":"copy"}: code

```
a{border-left:1px solid;border-left-color:var(--a)}
```
