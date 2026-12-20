## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,15|9,13|13,15]number whitespace[15,16] delim[16,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="x" name[2,3] value[4,22]
      value: Function[4,22] name="calc" name[4,8]
        value[0]: Dimension[9,15] name="px" value=100000000000000000000 name[13,15] value[9,13]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Delim[16,17] value="+"
        value[3]: Whitespace[17,18] value=" "
        value[4]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1e20px + 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(1e20px + 1px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1e20px + 1px)}
```
