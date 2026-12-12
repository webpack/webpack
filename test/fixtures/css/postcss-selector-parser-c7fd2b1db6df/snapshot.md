## tokenizes: tokens

```
ident[0,2] left-square-bracket[2,3] whitespace[3,5] ident[5,9] whitespace[9,11] delim[11,12] delim[12,13] whitespace[13,15] string[15,21|16,20] whitespace[21,23] right-square-bracket[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: SimpleBlock[2,24] value="["
      value[0]: Whitespace[3,5] value="  "
      value[1]: Ident[5,9] value="href"
      value[2]: Whitespace[9,11] value="  "
      value[3]: Delim[11,12] value="*"
      value[4]: Delim[12,13] value="="
      value[5]: Whitespace[13,15] value="  "
      value[6]: String[15,21] value="test" value[16,20]
      value[7]: Whitespace[21,23] value="  "
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
h1[href *= "test"] {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
h1[href*=test]{color:red}
```

## prints {"mode":"copy"}: code

```
h1[  href  *=  "test"  ]{color:red}
```
