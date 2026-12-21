## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] delim[13,14] ident[14,17] whitespace[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    rules: QualifiedRule[13,30] block[18,30]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,17] value="b "
      prelude[2]: Whitespace[17,18] value=" "
      declarations: Declaration[19,29] name="color" name[19,24] value[25,29]
        value: Ident[25,29] value="blue"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  .b\  {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;.b\ {color:blue}}
```

## prints {"mode":"copy"}: code

```
.a{color:red;.b\  {color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.a{color:red}.a .b\ {color:blue}
```
