## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] whitespace[9,10] function[10,16|10,15] ident[16,23] delim[23,24] number[24,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="filter" name[2,8] value[10,27]
      value: Function[10,27] name="ALPHA" name[10,15]
        value[0]: Ident[16,23] value="opacity"
        value[1]: Delim[23,24] value="="
        value[2]: Number[24,26] value=60 integer value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: alpha(opacity=60);
}

```

## prints {"mode":"minify"}: code

```
a{filter:alpha(opacity=60)}
```

## prints {"mode":"copy"}: code

```
a{filter: ALPHA(opacity=60)}
```
