## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,12|4,11] dimension[12,15|12,13|13,15]integer whitespace[15,16] delim[16,17] whitespace[17,18] percentage[18,20|18,19]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: Function[4,21] name="-o-calc" name[4,11]
        value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Delim[16,17] value="+"
        value[3]: Whitespace[17,18] value=" "
        value[4]: Percentage[18,20] value=1 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -o-calc(1px + 1%);
}

```

## prints {"mode":"minify"}: code

```
a{p:-o-calc(1px + 1%)}
```

## prints {"mode":"copy"}: code

```
a{p:-o-calc(1px + 1%)}
```
