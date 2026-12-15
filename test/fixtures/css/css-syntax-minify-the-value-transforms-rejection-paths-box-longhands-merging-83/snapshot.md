## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] delim[6,7] ident[7,10] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,11] name="is" name[3,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,10] value="b)"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:is(.b\)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a.b\){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
.a.b\){color:red}
```

## prints {"mode":"copy"}: code

```
.a:is(.b\)){color:red}
```
