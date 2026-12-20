## tokenizes: tokens

```
delim[0,1] function[1,3|1,2] whitespace[3,4] right-parenthesis[4,5] left-parenthesis[5,6] ident[6,7] right-parenthesis[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Function[1,5] name="a" name[1,2]
      value: Whitespace[3,4] value=" "
    prelude[2]: SimpleBlock[5,8] value="("
      value: Ident[6,7] value="b"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
.a( )(b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a()(b){color:red}
```

## prints {"mode":"copy"}: code

```
.a( )(b){color:red}
```
