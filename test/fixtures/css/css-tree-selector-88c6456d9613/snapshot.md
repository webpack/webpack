## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] number[16,18]integer right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,19] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=3 integer name[12,13] value[11,12]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="-"
      value[3]: Whitespace[15,16] value=" "
      value[4]: Number[16,18] value=-1 integer value[16,18]
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(3n - -1) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(3n - -1){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(3n - -1){color:red}
```
