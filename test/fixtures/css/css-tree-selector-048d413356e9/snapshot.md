## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,7] comma[7,8] delim[8,9] ident[9,10] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,11] name="NoT" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,7] value="a"
      value[2]: Comma[7,8] value=","
      value[3]: Delim[8,9] value="."
      value[4]: Ident[9,10] value="b"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(.a, .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:not(.a,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:NoT(.a,.b){color:red}
```
