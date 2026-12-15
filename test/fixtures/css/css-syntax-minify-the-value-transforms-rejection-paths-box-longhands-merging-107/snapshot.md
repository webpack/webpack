## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,13|9,12] ident[13,16] right-parenthesis[16,17] semicolon[17,18] ident[18,28] colon[28,29] dimension[29,32|29,30|30,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="margin" name[2,8] value[9,17]
      value: Function[9,17] name="var" name[9,12]
        value: Ident[13,16] value="--m"
    declarations[1]: Declaration[18,32] name="margin-top" name[18,28] value[29,32]
      value: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: var(--m);
  margin-top: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--m);margin-top:1px}
```

## prints {"mode":"copy"}: code

```
a{margin:var(--m);margin-top:1px}
```
