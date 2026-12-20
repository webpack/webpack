## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] ident[11,16] right-curly-bracket[16,17] delim[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,17] block[2,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,16] name="display" name[3,10] value[11,16]
      value: Ident[11,16] value="block"
  rules[1]: QualifiedRule[17,30] block[19,30]
    prelude[0]: Delim[17,18] value="."
    prelude[1]: Ident[18,19] value="a"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  display: block;
}
.a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;display:block}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{color:red;display:block}
```

## prints {"mode":"copy"}: code

```
.a{display:block}.a{color:red}
```
