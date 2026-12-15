## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] colon[9,10] function[10,16|10,15] delim[16,17] ident[17,18] whitespace[18,19] delim[19,20] whitespace[20,21] delim[21,22] ident[22,23] right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="layer" name[1,6] block[8,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,35] block[24,35]
      prelude[0]: Colon[9,10] value=":"
      prelude[1]: Function[10,24] name="where" name[10,15]
        value[0]: Delim[16,17] value="."
        value[1]: Ident[17,18] value="a"
        value[2]: Whitespace[18,19] value=" "
        value[3]: Delim[19,20] value=">"
        value[4]: Whitespace[20,21] value=" "
        value[5]: Delim[21,22] value="."
        value[6]: Ident[22,23] value="b"
      declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer x {
  :where(.a > .b) {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer x{:where(.a>.b){color:red}}
```

## prints {"mode":"copy"}: code

```
@layer x{:where(.a > .b){color:red}}
```
