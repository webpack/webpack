## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,30|14,29] ident[30,33] comma[33,34] string[34,40|35,39] whitespace[40,41] percentage[41,44|41,43]integer whitespace[44,45] percentage[45,48|45,47]integer right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,49] name="background" name[3,13] value[14,49]
      value: Function[14,49] name="linear-gradient" name[14,29]
        value[0]: Ident[30,33] value="red"
        value[1]: Comma[33,34] value=","
        value[2]: String[34,40] value="x\\," value[35,39]
        value[3]: Whitespace[40,41] value=" "
        value[4]: Percentage[41,44] value=10 integer value[41,43]
        value[5]: Whitespace[44,45] value=" "
        value[6]: Percentage[45,48] value=20 integer value[45,47]
```

## prints {"mode":"beautify"}: code

```
.b {
  background: linear-gradient(red, "x\\," 10% 20%);
}

```

## prints {"mode":"minify"}: code

```
.b{background:linear-gradient(red,"x\\," 10% 20%)}
```

## prints {"mode":"copy"}: code

```
.b{background:linear-gradient(red,"x\\," 10% 20%)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
.b{background:linear-gradient(red,"x\\," 10%,"x\\," 20%)}
```
