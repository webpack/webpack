## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] function[15,20|15,19] number[20,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] number[24,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="column-count" name[2,14] value[15,26]
      value: Function[15,26] name="calc" name[15,19]
        value[0]: Number[20,21] value=1 integer value[20,21]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="-"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  column-count: calc(1 - 1);
}

```

## prints {"mode":"minify"}: code

```
a{column-count:calc(0)}
```

## prints {"mode":"copy"}: code

```
a{column-count:calc(1 - 1)}
```
