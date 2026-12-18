## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,13] right-curly-bracket[13,14] whitespace[14,15] at-keyword[15,24|16,24] whitespace[24,25] ident[25,29] colon[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] whitespace[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="height" name[2,8] value[9,13]
      value: Ident[9,13] value="Tall"
  rules[1]: AtRule[15,34] name="value" name[16,24]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: Ident[25,29] value="Tall"
    prelude[2]: Colon[29,30] value=":"
    prelude[3]: Whitespace[30,31] value=" "
    prelude[4]: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  height: Tall;
}
@\76 alue Tall: 1px;

```

## prints {"mode":"minify"}: code

```
a{height:Tall}@value Tall: 1px;
```

## prints {"mode":"copy"}: code

```
a{height:Tall}
@\76 alue Tall: 1px;

```
