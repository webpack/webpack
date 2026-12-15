## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,15] whitespace[15,16] delim[16,17] whitespace[17,18] delim[18,19] ident[19,24] right-parenthesis[24,25] whitespace[25,26] delim[26,27] whitespace[27,28] ident[28,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[30,41]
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
    prelude[3]: Whitespace[25,26] value=" "
    prelude[4]: Delim[26,27] value=">"
    prelude[5]: Whitespace[27,28] value=" "
    prelude[6]: Ident[28,30] value="h1"
    declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
      value: Ident[37,40] value="red"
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
h1:not(.heading > .title) > h1{color:red}
```
