## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer whitespace[10,11] delim[11,12] whitespace[12,13] dimension[13,16|13,14|14,16]integer right-parenthesis[16,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value[0]: Function[4,17] name="calc" name[4,8]
        value[0]: Number[9,10] value=2 integer value[9,10]
        value[1]: Whitespace[10,11] value=" "
        value[2]: Delim[11,12] value="*"
        value[3]: Whitespace[12,13] value=" "
        value[4]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,21] name="px" value=3 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(2 * 1px) 3px;
}

```

## prints {"mode":"minify"}: code

```
a{p:2px 3px}
```

## prints {"mode":"copy"}: code

```
a{p:calc(2 * 1px) 3px}
```
