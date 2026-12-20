## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,15] comma[15,16] whitespace[16,17] delim[17,18] ident[18,23] comma[23,24] whitespace[24,25] delim[25,26] ident[26,33] right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[34,45]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Function[3,34] name="not" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,15] value="heading"
      value[2]: Comma[15,16] value=","
      value[3]: Whitespace[16,17] value=" "
      value[4]: Delim[17,18] value="."
      value[5]: Ident[18,23] value="title"
      value[6]: Comma[23,24] value=","
      value[7]: Whitespace[24,25] value=" "
      value[8]: Delim[25,26] value="."
      value[9]: Ident[26,33] value="content"
    declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
      value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:not(.heading, .title, .content) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1:not(.heading,.title,.content){color:red}
```

## prints {"mode":"copy"}: code

```
h1:not(.heading, .title, .content){color:red}
```
