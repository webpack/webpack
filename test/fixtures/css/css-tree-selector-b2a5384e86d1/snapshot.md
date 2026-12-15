## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] ident[3,4] delim[4,5] delim[5,6] string[6,9|7,8] right-square-bracket[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude: SimpleBlock[0,10] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="|"
      value[2]: Ident[3,4] value="b"
      value[3]: Delim[4,5] value="|"
      value[4]: Delim[5,6] value="="
      value[5]: String[6,9] value="c" value[7,8]
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
[a|b|="c"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[a|b|=c]{color:red}
```

## prints {"mode":"copy"}: code

```
[a|b|="c"]{color:red}
```
