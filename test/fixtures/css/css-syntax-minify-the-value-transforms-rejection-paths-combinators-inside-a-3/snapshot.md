## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] delim[10,11] ident[11,12] right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,13] name="has" name[1,4]
      value[0]: Delim[5,6] value="."
      value[1]: Ident[6,7] value="a"
      value[2]: Whitespace[7,8] value=" "
      value[3]: Delim[8,9] value=">"
      value[4]: Whitespace[9,10] value=" "
      value[5]: Delim[10,11] value="."
      value[6]: Ident[11,12] value="b"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
:has(.a > .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:has(.a>.b){color:red}
```

## prints {"mode":"copy"}: code

```
:has(.a > .b){color:red}
```
