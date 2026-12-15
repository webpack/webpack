## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] delim[5,6] ident[6,7] comma[7,8] delim[8,9] delim[9,10] ident[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="is" name[1,3]
      value[0]: Delim[4,5] value=">"
      value[1]: Delim[5,6] value="."
      value[2]: Ident[6,7] value="a"
      value[3]: Comma[7,8] value=","
      value[4]: Delim[8,9] value="+"
      value[5]: Delim[9,10] value="."
      value[6]: Ident[10,11] value="b"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(> .a, + .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is(>.a,+.b){color:red}
```

## prints {"mode":"copy"}: code

```
:is(>.a,+.b){color:red}
```
