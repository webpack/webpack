## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,13|9,12] ident[13,18] comma[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="top" name[4,7] value[9,24]
      value: Function[9,24] name="var" name[9,12]
        value[0]: Ident[13,18] value="--foo"
        value[1]: Comma[18,19] value=","
        value[2]: Whitespace[19,20] value=" "
        value[3]: Dimension[20,23] name="px" value=0 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  top: var(--foo, 0px);
}

```

## prints {"mode":"minify"}: code

```
a{top:var(--foo,0px)}
```

## prints {"mode":"copy"}: code

```
a { top: var(--foo, 0px); }
```
