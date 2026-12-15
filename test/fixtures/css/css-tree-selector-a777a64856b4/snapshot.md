## tokenizes: tokens

```
colon[0,1] function[1,14|1,13] comma[14,15] delim[15,16] ident[16,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="host-context" name[1,13]
      value[0]: Comma[14,15] value=","
      value[1]: Delim[15,16] value="."
      value[2]: Ident[16,17] value="b"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
:host-context(, .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host-context(,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:host-context(,.b){color:red}
```
