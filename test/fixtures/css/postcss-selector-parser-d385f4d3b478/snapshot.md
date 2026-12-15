## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,15] comma[15,16] whitespace[16,17] delim[17,18] ident[18,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Function[3,23] name="not" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,15] value="strudel"
      value[2]: Comma[15,16] value=","
      value[3]: Whitespace[16,17] value=" "
      value[4]: Delim[17,18] value="."
      value[5]: Ident[18,22] value="food"
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:not(.strudel, .food) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1:not(.strudel,.food){color:red}
```

## prints {"mode":"copy"}: code

```
h1:not(.strudel, .food){color:red}
```
