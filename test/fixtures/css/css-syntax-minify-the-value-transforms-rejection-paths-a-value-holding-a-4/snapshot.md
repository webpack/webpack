## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,23|19,22] ident[23,26] comma[26,27] function[27,31|27,30] ident[31,34] comma[34,35] ident[35,40] right-parenthesis[40,41] right-parenthesis[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="background-color" name[2,18] value[19,42]
      value: Function[19,42] name="var" name[19,22]
        value[0]: Ident[23,26] value="--a"
        value[1]: Comma[26,27] value=","
        value[2]: Function[27,41] name="var" name[27,30]
          value[0]: Ident[31,34] value="--b"
          value[1]: Comma[34,35] value=","
          value[2]: Ident[35,40] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  background-color: var(--a, var(--b, white));
}

```

## prints {"mode":"minify"}: code

```
a{background-color:var(--a,var(--b,white))}
```

## prints {"mode":"copy"}: code

```
a{background-color:var(--a,var(--b,white))}
```
