## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,37|13,36] ident[37,40] whitespace[40,41] percentage[41,43|41,42]integer comma[43,44] ident[44,47] whitespace[47,48] percentage[48,51|48,50]integer right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,52] name="background" name[2,12] value[13,52]
      value: Function[13,52] name="-webkit-linear-gradient" name[13,36]
        value[0]: Ident[37,40] value="red"
        value[1]: Whitespace[40,41] value=" "
        value[2]: Percentage[41,43] value=0 integer value[41,42]
        value[3]: Comma[43,44] value=","
        value[4]: Ident[44,47] value="red"
        value[5]: Whitespace[47,48] value=" "
        value[6]: Percentage[48,51] value=50 integer value[48,50]
```

## prints {"mode":"beautify"}: code

```
a {
  background: -webkit-linear-gradient(red 0%, red 50%);
}

```

## prints {"mode":"minify"}: code

```
a{background:-webkit-linear-gradient(red 0%,red 50%)}
```

## prints {"mode":"copy"}: code

```
a{background:-webkit-linear-gradient(red 0%,red 50%)}
```
