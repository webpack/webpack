## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] ident[6,11] colon[11,12] colon[12,13] ident[13,23] right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,24] name="is" name[3,5]
      value[0]: Ident[6,11] value="input"
      value[1]: Colon[11,12] value=":"
      value[2]: Colon[12,13] value=":"
      value[3]: Ident[13,23] value="-ms-expand"
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:is(input::-ms-expand) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a:is(input::-ms-expand){color:red}
```

## prints {"mode":"copy"}: code

```
.a:is(input::-ms-expand){color:red}
```
