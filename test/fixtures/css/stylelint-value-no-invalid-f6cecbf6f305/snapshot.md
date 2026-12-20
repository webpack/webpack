## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] function[14,21|14,20] number[21,23]integer comma[23,24] whitespace[24,25] number[25,27]integer right-parenthesis[27,28] whitespace[28,29] delim[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="top" name[4,7] value[9,35]
      value: Function[9,35] name="calc" name[9,13]
        value[0]: Function[14,28] name="random" name[14,20]
          value[0]: Number[21,23] value=10 integer value[21,23]
          value[1]: Comma[23,24] value=","
          value[2]: Whitespace[24,25] value=" "
          value[3]: Number[25,27] value=50 integer value[25,27]
        value[1]: Whitespace[28,29] value=" "
        value[2]: Delim[29,30] value="+"
        value[3]: Whitespace[30,31] value=" "
        value[4]: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(random(10, 50) + 1px);
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(random(10,50) + 1px)}
```

## prints {"mode":"copy"}: code

```
a { top: calc(random(10, 50) + 1px); }
```
