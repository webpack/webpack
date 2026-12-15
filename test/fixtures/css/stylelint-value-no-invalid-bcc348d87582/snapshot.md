## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,15|9,14] function[15,20|15,19] dimension[20,23|20,21|21,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] number[26,27]integer right-parenthesis[27,28] right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="top" name[4,7] value[9,29]
      value: Function[9,29] name="--foo" name[9,14]
        value: Function[15,28] name="calc" name[15,19]
          value[0]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
          value[1]: Whitespace[23,24] value=" "
          value[2]: Delim[24,25] value="+"
          value[3]: Whitespace[25,26] value=" "
          value[4]: Number[26,27] value=2 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  top: --foo(calc(1px + 2));
}

```

## prints {"mode":"minify"}: code

```
a{top:--foo(calc(1px + 2))}
```

## prints {"mode":"copy"}: code

```
a { top: --foo(calc(1px + 2)); }
```
