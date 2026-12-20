## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] whitespace[9,10] function[10,17|10,16] ident[17,22] delim[22,23] ident[23,26] right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="filter" name[2,8] value[10,27]
      value: Function[10,27] name="chroma" name[10,16]
        value[0]: Ident[17,22] value="color"
        value[1]: Delim[22,23] value="="
        value[2]: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  filter: chroma(color=red);
}

```

## prints {"mode":"minify"}: code

```
a{filter:chroma(color=red)}
```

## prints {"mode":"copy"}: code

```
a{filter: chroma(color=red)}
```
