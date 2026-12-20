## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] function[25,29|25,28] ident[29,32] right-parenthesis[32,33] right-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] function[42,46|42,45] ident[46,49] right-parenthesis[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="color" name[2,7] value[8,16]
      value: Function[8,16] name="var" name[8,11]
        value: Ident[12,15] value="--e"
  rules[1]: QualifiedRule[17,34] block[18,34]
    prelude: Ident[17,18] value="b"
    declarations: Declaration[19,33] name="color" name[19,24] value[25,33]
      value: Function[25,33] name="var" name[25,28]
        value: Ident[29,32] value="--e"
  rules[2]: QualifiedRule[34,51] block[35,51]
    prelude: Ident[34,35] value="c"
    declarations: Declaration[36,50] name="color" name[36,41] value[42,50]
      value: Function[42,50] name="var" name[42,45]
        value: Ident[46,49] value="--e"
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--e);
}
b {
  color: var(--e);
}
c {
  color: var(--e);
}

```

## prints {"mode":"minify"}: code

```
a,b,c{color:var(--e)}
```

## prints {"mode":"copy"}: code

```
a{color:var(--e)}b{color:var(--e)}c{color:var(--e)}
```
