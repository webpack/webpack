## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,14|9,13] dimension[14,17|14,15|15,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer right-parenthesis[23,24] whitespace[24,25] delim[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="x" name[2,3] value[4,31]
      value: Function[4,31] name="calc" name[4,8]
        value[0]: Function[9,24] name="calc" name[9,13]
          value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
          value[1]: Whitespace[17,18] value=" "
          value[2]: Delim[18,19] value="+"
          value[3]: Whitespace[19,20] value=" "
          value[4]: Dimension[20,23] name="px" value=2 integer name[21,23] value[20,21]
        value[1]: Whitespace[24,25] value=" "
        value[2]: Delim[25,26] value="+"
        value[3]: Whitespace[26,27] value=" "
        value[4]: Dimension[27,30] name="px" value=3 integer name[28,30] value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(calc(1px + 2px) + 3px);
}

```

## prints {"mode":"minify"}: code

```
a{x:6px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(calc(1px + 2px) + 3px)}
```
