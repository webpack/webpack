## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,10|3,9] delim[10,11] ident[11,12] comma[12,13] whitespace[13,14] delim[14,15] ident[15,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="e"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,17] name="extend" name[3,9]
      value[0]: Delim[10,11] value="."
      value[1]: Ident[11,12] value="f"
      value[2]: Comma[12,13] value=","
      value[3]: Whitespace[13,14] value=" "
      value[4]: Delim[14,15] value="."
      value[5]: Ident[15,16] value="g"
    prelude[4]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
.e:extend(.f, .g) {
}

```

## prints {"mode":"copy"}: code

```
.e:extend(.f, .g) {}

```
