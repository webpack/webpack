## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] ident[18,26] whitespace[26,27] function[27,32|27,31] delim[32,33] ident[33,39] delim[39,40] right-parenthesis[40,41] right-parenthesis[41,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="content" name[4,11] value[13,42]
      value: Function[13,42] name="attr" name[13,17]
        value[0]: Ident[18,26] value="data-foo"
        value[1]: Whitespace[26,27] value=" "
        value[2]: Function[27,41] name="type" name[27,31]
          value[0]: Delim[32,33] value="<"
          value[1]: Ident[33,39] value="string"
          value[2]: Delim[39,40] value=">"
```

## prints {"mode":"beautify"}: code

```
a {
  content: attr(data-foo type(<string>));
}

```

## prints {"mode":"minify"}: code

```
a{content:attr(data-foo type(<string>))}
```

## prints {"mode":"copy"}: code

```
a { content: attr(data-foo type(<string>)); }
```
