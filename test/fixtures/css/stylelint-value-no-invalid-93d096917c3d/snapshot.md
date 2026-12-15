## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,18|12,17] ident[18,25] delim[25,26] number[26,28]integer right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="filter" name[4,10] value[12,29]
      value: Function[12,29] name="alpha" name[12,17]
        value[0]: Ident[18,25] value="opacity"
        value[1]: Delim[25,26] value="="
        value[2]: Number[26,28] value=30 integer value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: alpha(opacity=30);
}

```

## prints {"mode":"minify"}: code

```
a{filter:alpha(opacity=30)}
```

## prints {"mode":"copy"}: code

```
a { filter: alpha(opacity=30); }
```
