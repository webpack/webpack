## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] left-parenthesis[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] dimension[16,19|16,17|17,19]integer right-parenthesis[19,20] delim[20,21] number[21,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="x" name[2,3] value[4,23]
      value: Function[4,23] name="calc" name[4,8]
        value[0]: SimpleBlock[9,20] value="("
          value[0]: Dimension[10,13] name="em" value=1 integer name[11,13] value[10,11]
          value[1]: Whitespace[13,14] value=" "
          value[2]: Delim[14,15] value="+"
          value[3]: Whitespace[15,16] value=" "
          value[4]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
        value[1]: Delim[20,21] value="*"
        value[2]: Number[21,22] value=2 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc((1em + 1px) * 2);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(2em + 2px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc((1em + 1px)*2)}
```
