## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] whitespace[6,8] delim[8,9] ident[9,10] delim[10,11] ident[11,12] whitespace[12,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,15] name="host" name[1,5]
      value[0]: Whitespace[6,8] value="  "
      value[1]: Delim[8,9] value="."
      value[2]: Ident[9,10] value="a"
      value[3]: Delim[10,11] value="."
      value[4]: Ident[11,12] value="b"
      value[5]: Whitespace[12,14] value="  "
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
:host(.a.b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:host(.a.b){color:red}
```

## prints {"mode":"copy"}: code

```
:host(  .a.b  ){color:red}
```
