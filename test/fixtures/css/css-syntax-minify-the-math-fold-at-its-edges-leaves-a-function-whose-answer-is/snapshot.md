## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,14|10,13] number[14,19]number right-parenthesis[19,20] semicolon[20,21] ident[21,26] colon[26,27] function[27,32|27,31] dimension[32,35|32,33|33,35]integer delim[35,36] function[36,40|36,39] number[40,45]number right-parenthesis[45,46] right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="opacity" name[2,9] value[10,20]
      value: Function[10,20] name="sin" name[10,13]
        value: Number[14,19] value=1e+307 value[14,19]
    declarations[1]: Declaration[21,47] name="width" name[21,26] value[27,47]
      value: Function[27,47] name="calc" name[27,31]
        value[0]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
        value[1]: Delim[35,36] value="*"
        value[2]: Function[36,46] name="cos" name[36,39]
          value: Number[40,45] value=1e+307 value[40,45]
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: sin(1e307);
  width: calc(1px * cos(1e307));
}

```

## prints {"mode":"minify"}: code

```
a{opacity:sin(1e307);width:calc(1px*cos(1e307))}
```

## prints {"mode":"copy"}: code

```
a{opacity:sin(1e307);width:calc(1px*cos(1e307))}
```
