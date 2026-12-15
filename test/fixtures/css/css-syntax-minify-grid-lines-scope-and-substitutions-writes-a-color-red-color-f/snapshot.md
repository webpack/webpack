## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] ident[13,18] colon[18,19] function[19,23|19,22] right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    declarations[1]: Declaration[13,24] name="color" name[13,18] value[19,24]
      value: Function[19,24] name="--f" name[19,22]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  color: --f();
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;color:--f()}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{color:red;color:--f()}
```

## prints {"mode":"copy"}: code

```
.a{color:red;color:--f()}
```
