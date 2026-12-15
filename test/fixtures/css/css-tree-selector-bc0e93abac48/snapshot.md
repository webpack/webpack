## tokenizes: tokens

```
colon[0,1] function[1,14|1,13] whitespace[14,16] delim[16,17] ident[17,18] delim[18,19] ident[19,20] whitespace[20,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,23] name="host-context" name[1,13]
      value[0]: Whitespace[14,16] value="  "
      value[1]: Delim[16,17] value="."
      value[2]: Ident[17,18] value="a"
      value[3]: Delim[18,19] value="."
      value[4]: Ident[19,20] value="b"
      value[5]: Whitespace[20,22] value="  "
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
:host-context(.a.b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host-context(.a.b){color:red}
```

## prints {"mode":"copy"}: code

```
:host-context(  .a.b  ){color:red}
```
