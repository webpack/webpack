## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,9] comma[9,10] delim[10,11] ident[11,12] right-parenthesis[12,13] whitespace[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,13] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,9] value="café"
      value[2]: Comma[9,10] value=","
      value[3]: Delim[10,11] value="."
      value[4]: Ident[11,12] value="b"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,15] value="c"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(.café, .b) c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is(.café,.b) c{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40"]}}: code

```
:-webkit-any(.café,.b) c{color:red}:-moz-any(.café,.b) c{color:red}:is(.café,.b) c{color:red}
```

## prints {"mode":"copy"}: code

```
:is(.café,.b) c{color:red}
```
