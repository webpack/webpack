## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,15] right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Function[3,16] name="not" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,15] value="heading"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:not(.heading) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1:not(.heading){color:red}
```

## prints {"mode":"copy"}: code

```
h1:not(.heading){color:red}
```
