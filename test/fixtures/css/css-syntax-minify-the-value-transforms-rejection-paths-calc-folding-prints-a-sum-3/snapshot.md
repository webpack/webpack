## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] left-parenthesis[9,10] percentage[10,14|10,13]integer whitespace[14,15] delim[15,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer right-parenthesis[20,21] delim[21,22] number[22,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="x" name[2,3] value[4,24]
      value: Function[4,24] name="calc" name[4,8]
        value[0]: SimpleBlock[9,21] value="("
          value[0]: Percentage[10,14] value=100 integer value[10,13]
          value[1]: Whitespace[14,15] value=" "
          value[2]: Delim[15,16] value="+"
          value[3]: Whitespace[16,17] value=" "
          value[4]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
        value[1]: Delim[21,22] value="/"
        value[2]: Number[22,23] value=2 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc((100% + 1px) / 2);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(50% + .5px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc((100% + 1px)/2)}
```
