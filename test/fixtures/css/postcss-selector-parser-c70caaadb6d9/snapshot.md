## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,12] right-parenthesis[12,13] colon[13,14] colon[14,15] ident[15,21] comma[21,22] whitespace[22,23] ident[23,24] colon[24,25] ident[25,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[36,47]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Function[3,13] name="not" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="food"
    prelude[3]: Colon[13,14] value=":"
    prelude[4]: Colon[14,15] value=":"
    prelude[5]: Ident[15,21] value="before"
    prelude[6]: Comma[21,22] value=","
    prelude[7]: Whitespace[22,23] value=" "
    prelude[8]: Ident[23,24] value="a"
    prelude[9]: Colon[24,25] value=":"
    prelude[10]: Ident[25,36] value="first-child"
    declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:not(.food)::before,
a:first-child {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:first-child,h1:not(.food):before{color:red}
```

## prints {"mode":"copy"}: code

```
h1:not(.food)::before, a:first-child{color:red}
```
