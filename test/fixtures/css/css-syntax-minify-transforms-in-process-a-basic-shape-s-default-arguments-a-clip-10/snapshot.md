## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] dimension[18,21|18,19|19,21]integer whitespace[21,22] ident[22,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] percentage[32,34|32,33]integer whitespace[34,35] delim[35,36] whitespace[36,37] dimension[37,40|37,38|38,40]integer right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="clip-path" name[2,11] value[12,41]
      value: Function[12,41] name="inset" name[12,17]
        value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Ident[22,27] value="round"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Dimension[28,31] name="px" value=0 integer name[29,31] value[28,29]
        value[5]: Whitespace[31,32] value=" "
        value[6]: Percentage[32,34] value=0 integer value[32,33]
        value[7]: Whitespace[34,35] value=" "
        value[8]: Delim[35,36] value="/"
        value[9]: Whitespace[36,37] value=" "
        value[10]: Dimension[37,40] name="em" value=0 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: inset(1px round 0px 0% / 0em);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:inset(1px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:inset(1px round 0px 0% / 0em)}
```
