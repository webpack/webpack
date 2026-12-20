## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,15] whitespace[15,16] delim[16,17] whitespace[17,18] delim[18,19] ident[19,24] right-parenthesis[24,25] whitespace[25,28] delim[28,29] whitespace[29,31] ident[31,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[33,44]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Function[3,25] name="not" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,15] value="heading"
      value[2]: Whitespace[15,16] value=" "
      value[3]: Delim[16,17] value=">"
      value[4]: Whitespace[17,18] value=" "
      value[5]: Delim[18,19] value="."
      value[6]: Ident[19,24] value="title"
    prelude[3]: Whitespace[25,28] value="   "
    prelude[4]: Delim[28,29] value=">"
    prelude[5]: Whitespace[29,31] value="  "
    prelude[6]: Ident[31,33] value="h1"
    declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
      value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:not(.heading > .title) > h1 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1:not(.heading>.title)>h1{color:red}
```

## prints {"mode":"copy"}: code

```
h1:not(.heading > .title)   >  h1{color:red}
```
