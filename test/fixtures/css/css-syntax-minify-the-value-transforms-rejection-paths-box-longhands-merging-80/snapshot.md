## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,7|3,6] delim[7,8] whitespace[8,9] colon[9,10] ident[10,31] right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[32,43]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,32] name="has" name[3,6]
      value[0]: Delim[7,8] value=">"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Colon[9,10] value=":"
      value[3]: Ident[10,31] value="-ms-input-placeholder"
    declarations: Declaration[33,42] name="color" name[33,38] value[39,42]
      value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:has(> :-ms-input-placeholder) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a:has(>:-ms-input-placeholder){color:red}
```

## prints {"mode":"copy"}: code

```
.a:has(> :-ms-input-placeholder){color:red}
```
