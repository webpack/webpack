## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] comma[4,5] delim[5,6] ident[6,7] right-parenthesis[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,8] name="is" name[1,3]
      value[0]: Comma[4,5] value=","
      value[1]: Delim[5,6] value="."
      value[2]: Ident[6,7] value="b"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(, .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is(,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:is(,.b){color:red}
```
