## tokenizes: tokens

```
colon[0,1] function[1,16|1,15] whitespace[16,18] dimension[18,21|18,20|20,21]integer whitespace[21,23] delim[23,24] whitespace[24,26] number[26,27]integer whitespace[27,29] right-parenthesis[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[30,41]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,30] name="nth-last-child" name[1,15]
      value[0]: Whitespace[16,18] value="  "
      value[1]: Dimension[18,21] name="n" value=3 integer name[20,21] value[18,20]
      value[2]: Whitespace[21,23] value="  "
      value[3]: Delim[23,24] value="-"
      value[4]: Whitespace[24,26] value="  "
      value[5]: Number[26,27] value=2 integer value[26,27]
      value[6]: Whitespace[27,29] value="  "
    declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
      value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-last-child(+3n - 2) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-last-child(3n+1){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-last-child(  +3n  -  2  ){color:red}
```
