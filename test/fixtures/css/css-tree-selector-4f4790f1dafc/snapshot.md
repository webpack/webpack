## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] number[9,10]integer whitespace[10,11] delim[11,12] whitespace[12,13] number[13,14]integer right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,15] name="unknown" name[1,8]
      value[0]: Number[9,10] value=1 integer value[9,10]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Delim[11,12] value="+"
      value[3]: Whitespace[12,13] value=" "
      value[4]: Number[13,14] value=2 integer value[13,14]
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
:unknown(1 + 2) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:unknown(1 + 2){color:red}
```

## prints {"mode":"copy"}: code

```
:unknown(1 + 2){color:red}
```
