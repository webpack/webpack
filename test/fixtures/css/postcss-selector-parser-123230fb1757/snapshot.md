## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,7|3,6] whitespace[7,8] delim[8,9] ident[9,16] whitespace[16,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Function[3,18] name="not" name[3,6]
      value[0]: Whitespace[7,8] value=" "
      value[1]: Delim[8,9] value="."
      value[2]: Ident[9,16] value="heading"
      value[3]: Whitespace[16,17] value=" "
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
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
h1:not( .heading ){color:red}
```
