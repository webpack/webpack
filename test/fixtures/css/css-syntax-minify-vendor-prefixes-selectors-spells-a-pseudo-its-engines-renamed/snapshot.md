## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,6] comma[6,7] delim[7,8] ident[8,9] right-parenthesis[9,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,10] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,6] value="a"
      value[2]: Comma[6,7] value=","
      value[3]: Delim[7,8] value="."
      value[4]: Ident[8,9] value="b"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,12] value="c"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(.a, .b) c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is(.a,.b) c{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40"]}}: code

```
:-webkit-any(.a,.b) c{color:red}:-moz-any(.a,.b) c{color:red}:is(.a,.b) c{color:red}
```

## prints {"mode":"copy"}: code

```
:is(.a,.b) c{color:red}
```
