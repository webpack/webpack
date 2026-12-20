## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,29] colon[29,30] number[30,31]integer semicolon[31,32] ident[32,37] colon[37,38] ident[38,41] semicolon[41,42] ident[42,61] colon[61,62] dimension[62,65|62,63|63,65]integer semicolon[65,66] ident[66,73] colon[73,74] ident[74,79] right-curly-bracket[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: AtRule[0,81] name="scope" name[1,6] block[14,81]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,80] block[17,80]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,31] name="margin-left" name[18,29] value[30,31]
        value: Number[30,31] value=0 integer value[30,31]
      declarations[1]: Declaration[32,41] name="color" name[32,37] value[38,41]
        value: Ident[38,41] value="red"
      declarations[2]: Declaration[42,65] name="margin-inline-start" name[42,61] value[62,65]
        value: Dimension[62,65] name="px" value=8 integer name[63,65] value[62,63]
      declarations[3]: Declaration[66,79] name="display" name[66,73] value[74,79]
        value: Ident[74,79] value="block"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    margin-left: 0;
    color: red;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{margin-left:0;color:red;margin-inline-start:8px;display:block}}
```
