## tokenizes: tokens

```
whitespace[0,2] delim[2,3] whitespace[3,6] comma[6,7] whitespace[7,9] delim[9,10] whitespace[10,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[2,24] block[13,24]
    prelude[0]: Delim[2,3] value="*"
    prelude[1]: Whitespace[3,6] value="   "
    prelude[2]: Comma[6,7] value=","
    prelude[3]: Whitespace[7,9] value="  "
    prelude[4]: Delim[9,10] value="*"
    prelude[5]: Whitespace[10,13] value="   "
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
* , * {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
*{color:red}
```

## prints {"mode":"copy"}: code

```
  *   ,  *   {color:red}
```
