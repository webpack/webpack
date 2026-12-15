## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] delim[7,8] ident[8,9] right-parenthesis[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] colon[21,22] function[22,28|22,27] delim[28,29] ident[29,30] right-parenthesis[30,31] left-curly-bracket[31,32] ident[32,38] colon[38,39] number[39,40]integer right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,21] block[10,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,10] name="local" name[1,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="x"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
  rules[1]: QualifiedRule[21,41] block[31,41]
    prelude[0]: Colon[21,22] value=":"
    prelude[1]: Function[22,31] name="local" name[22,27]
      value[0]: Delim[28,29] value="."
      value[1]: Ident[29,30] value="x"
    declarations: Declaration[32,40] name="margin" name[32,38] value[39,40]
      value: Number[39,40] value=0 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
:local(.x) {
  color: red;
}
:local(.x) {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
:local(.x){color:red;margin:0}
```

## prints {"mode":"copy"}: code

```
:local(.x){color:red}:local(.x){margin:0}
```
