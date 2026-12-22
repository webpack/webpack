## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] delim[2,3] string[3,8|4,7] ident[8,9] right-square-bracket[9,10] left-curly-bracket[10,11] delim[11,12] whitespace[12,13] delim[13,14] ident[14,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] right-curly-bracket[30,31] whitespace[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,31] block[10,31]
    prelude: SimpleBlock[0,10] value="["
      value[0]: Ident[1,2] value="a"
      value[1]: Delim[2,3] value="="
      value[2]: String[3,8] value="x y" value[4,7]
      value[3]: Ident[8,9] value="i"
    rules: QualifiedRule[11,30] block[19,30]
      prelude[0]: Delim[11,12] value="&"
      prelude[1]: Whitespace[12,13] value=" "
      prelude[2]: Delim[13,14] value="."
      prelude[3]: Ident[14,19] value="child"
      declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
        value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
[a="x y" i] {
  & .child {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
[a="x y"i]{& .child{color:red}}
```

## prints {"mode":"copy"}: code

```
[a="x y"i]{& .child{color:red}}

```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
[a="x y"i] .child{color:red}
```
