## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,22|18,19|19,22]integer whitespace[22,26] delim[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
length 577, sha256 ed131a31fb789d74
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="padding" name[4,11] v
…
ace[22,26] value="\t\f\r\t"
        value[2]: Delim[26,27] value="+"
        value[3]: Whitespace[27,28] value=" "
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
"a { padding: calc(1rem\t\f\r\t+ 1em); }"
```
