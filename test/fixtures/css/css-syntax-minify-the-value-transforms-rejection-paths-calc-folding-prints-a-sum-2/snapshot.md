## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer delim[10,11] left-parenthesis[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] delim[16,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="x" name[2,3] value[4,23]
      value: Function[4,23] name="calc" name[4,8]
        value[0]: Number[9,10] value=2 integer value[9,10]
        value[1]: Delim[10,11] value="*"
        value[2]: SimpleBlock[11,22] value="("
          value[0]: Dimension[12,15] name="em" value=1 integer name[13,15] value[12,13]
          value[1]: Whitespace[15,16] value=" "
          value[2]: Delim[16,17] value="+"
          value[3]: Whitespace[17,18] value=" "
          value[4]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(2 * (1em + 1px));
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(2em + 2px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(2*(1em + 1px))}
```
