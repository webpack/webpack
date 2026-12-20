## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,16|12,15] ident[16,19] right-parenthesis[19,20] semicolon[20,21] ident[21,32] colon[32,33] number[33,34]integer semicolon[34,35] ident[35,45] colon[45,46] ident[46,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="flex-grow" name[2,11] value[12,20]
      value: Function[12,20] name="var" name[12,15]
        value: Ident[16,19] value="--g"
    declarations[1]: Declaration[21,34] name="flex-shrink" name[21,32] value[33,34]
      value: Number[33,34] value=1 integer value[33,34]
    declarations[2]: Declaration[35,50] name="flex-basis" name[35,45] value[46,50]
      value: Ident[46,50] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-grow: var(--g);
  flex-shrink: 1;
  flex-basis: auto;
}

```

## prints {"mode":"minify"}: code

```
a{flex-grow:var(--g);flex-shrink:1;flex-basis:auto}
```

## prints {"mode":"copy"}: code

```
a{flex-grow:var(--g);flex-shrink:1;flex-basis:auto}
```
