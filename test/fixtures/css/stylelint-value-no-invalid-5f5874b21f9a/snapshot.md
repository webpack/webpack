## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,18|12,17] ident[18,25] delim[25,26] function[26,31|26,30] dimension[31,35|31,33|33,35]integer whitespace[35,36] delim[36,37] whitespace[37,38] number[38,40]integer right-parenthesis[40,41] right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="filter" name[4,10] value[12,42]
      value: Function[12,42] name="alpha" name[12,17]
        value[0]: Ident[18,25] value="opacity"
        value[1]: Delim[25,26] value="="
        value[2]: Function[26,41] name="calc" name[26,30]
          value[0]: Dimension[31,35] name="px" value=20 integer name[33,35] value[31,33]
          value[1]: Whitespace[35,36] value=" "
          value[2]: Delim[36,37] value="+"
          value[3]: Whitespace[37,38] value=" "
          value[4]: Number[38,40] value=10 integer value[38,40]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: alpha(opacity=calc(20px + 10));
}

```

## prints {"mode":"minify"}: code

```
a{filter:alpha(opacity=calc(20px + 10))}
```

## prints {"mode":"copy"}: code

```
a { filter: alpha(opacity=calc(20px + 10)); }
```
