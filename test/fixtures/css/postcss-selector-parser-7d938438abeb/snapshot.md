## tokenizes: tokens

```
delim[0,1] ident[1,10] delim[10,11] delim[11,12] ident[12,15] colon[15,16] ident[16,26] colon[26,27] function[27,31|27,30] colon[31,32] ident[32,43] right-parenthesis[43,44] left-curly-bracket[44,45] ident[45,50] colon[50,51] ident[51,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[44,55]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,10] value="btn-group"
    prelude[2]: Delim[10,11] value=">"
    prelude[3]: Delim[11,12] value="."
    prelude[4]: Ident[12,15] value="btn"
    prelude[5]: Colon[15,16] value=":"
    prelude[6]: Ident[16,26] value="last-child"
    prelude[7]: Colon[26,27] value=":"
    prelude[8]: Function[27,44] name="not" name[27,30]
      value[0]: Colon[31,32] value=":"
      value[1]: Ident[32,43] value="first-child"
    declarations: Declaration[45,54] name="color" name[45,50] value[51,54]
      value: Ident[51,54] value="red"
```

## prints {"mode":"beautify"}: code

```
.btn-group > .btn:last-child:not(:first-child) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.btn-group>.btn:last-child:not(:first-child){color:red}
```

## prints {"mode":"copy"}: code

```
.btn-group>.btn:last-child:not(:first-child){color:red}
```
