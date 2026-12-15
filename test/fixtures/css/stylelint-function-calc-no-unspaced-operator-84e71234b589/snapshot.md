## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,22|18,19|19,22]integer whitespace[22,23] delim[23,24] whitespace[24,28] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
length 577, sha256 3590db91bbaac3ab
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="padding" name[4,11] v
…
ace[22,23] value=" "
        value[2]: Delim[23,24] value="+"
        value[3]: Whitespace[24,28] value="\t\r\f\t"
        value[4]: Dimension[28,31] name="em" value=1 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1rem + 1em);
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(1rem + 1em)}
```

## prints {"mode":"copy"}: code

```
"a { padding: calc(1rem +\t\r\f\t1em); }"
```
