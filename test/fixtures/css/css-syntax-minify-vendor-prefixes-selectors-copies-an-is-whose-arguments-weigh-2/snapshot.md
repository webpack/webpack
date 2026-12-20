## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] left-square-bracket[4,5] ident[5,15] delim[15,16] string[16,21|17,20] right-square-bracket[21,22] comma[22,23] delim[23,24] ident[24,25] right-parenthesis[25,26] whitespace[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[28,39]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,26] name="is" name[1,3]
      value[0]: SimpleBlock[4,22] value="["
        value[0]: Ident[5,15] value="data-value"
        value[1]: Delim[15,16] value="="
        value[2]: String[16,21] value="a,b" value[17,20]
      value[1]: Comma[22,23] value=","
      value[2]: Delim[23,24] value="."
      value[3]: Ident[24,25] value="b"
    prelude[2]: Whitespace[26,27] value=" "
    prelude[3]: Ident[27,28] value="c"
    declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
:is([data-value="a,b"], .b) c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:is([data-value="a,b"],.b) c{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40"]}}: code

```
:-webkit-any([data-value="a,b"],.b) c{color:red}:-moz-any([data-value="a,b"],.b) c{color:red}:is([data-value="a,b"],.b) c{color:red}
```

## prints {"mode":"copy"}: code

```
:is([data-value="a,b"],.b) c{color:red}
```
