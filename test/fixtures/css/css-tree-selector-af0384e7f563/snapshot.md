## tokenizes: tokens

```
delim[0,1] delim[1,2] delim[2,3] colon[3,4] function[4,8|4,7] delim[8,9] right-parenthesis[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Delim[1,2] value="|"
    prelude[2]: Delim[2,3] value="*"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Function[4,10] name="not" name[4,7]
      value: Delim[8,9] value="*"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
*|*:not(*) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
*|*:not(*){color:red}
```

## prints {"mode":"copy"}: code

```
*|*:not(*){color:red}
```
