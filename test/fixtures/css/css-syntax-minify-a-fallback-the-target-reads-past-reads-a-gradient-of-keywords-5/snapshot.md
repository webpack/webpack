## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,13|11,12] semicolon[13,14] ident[14,21] colon[21,22] function[22,26|22,25] ident[26,29] comma[29,30] string[30,34|31,33] right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="content" name[2,9] value[10,13]
      value: String[10,13] value="a" value[11,12]
    declarations[1]: Declaration[14,35] name="content" name[14,21] value[22,35]
      value: Function[22,35] name="var" name[22,25]
        value[0]: Ident[26,29] value="--c"
        value[1]: Comma[29,30] value=","
        value[2]: String[30,34] value=")" value[31,33]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "a";
  content: var(--c, "\)");
}

```

## prints {"mode":"minify"}: code

```
a{content:"a";content:var(--c,"\)")}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{content:var(--c,"\)")}
```

## prints {"mode":"copy"}: code

```
a{content:"a";content:var(--c,"\)")}
```
