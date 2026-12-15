## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,14|9,13] percentage[14,18|14,17]integer whitespace[18,19] delim[19,20] whitespace[20,21] function[21,42|21,41] dimension[42,46|42,43|43,46]integer right-parenthesis[46,47] right-parenthesis[47,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="top" name[4,7] value[9,48]
      value: Function[9,48] name="calc" name[9,13]
        value[0]: Percentage[14,18] value=100 integer value[14,17]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Delim[19,20] value="-"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Function[21,47] name="--my-custom-function" name[21,41]
          value: Dimension[42,46] name="rem" value=1 integer name[43,46] value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  top: calc(100% - --my-custom-function(1rem));
}

```

## prints {"mode":"minify"}: code

```
a{top:calc(100% - --my-custom-function(1rem))}
```

## prints {"mode":"copy"}: code

```
a { top: calc(100% - --my-custom-function(1rem)); }
```
