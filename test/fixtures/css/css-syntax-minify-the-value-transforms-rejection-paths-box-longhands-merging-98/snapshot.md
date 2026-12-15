## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,9|3,8] delim[9,10] ident[10,11] right-parenthesis[11,12] whitespace[12,13] colon[13,14] ident[14,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[35,46]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,12] name="where" name[3,8]
      value[0]: Delim[9,10] value="."
      value[1]: Ident[10,11] value="b"
    prelude[4]: Whitespace[12,13] value=" "
    prelude[5]: Colon[13,14] value=":"
    prelude[6]: Ident[14,35] value="-ms-input-placeholder"
    declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
      value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:where(.b) :-ms-input-placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a:where(.b) :-ms-input-placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
.a:where(.b) :-ms-input-placeholder{color:red}
```
