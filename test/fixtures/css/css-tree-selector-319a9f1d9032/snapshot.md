## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] ident[2,6] delim[6,7] string[7,14|8,13] right-square-bracket[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude: SimpleBlock[0,15] value="["
      value[0]: Delim[1,2] value="|"
      value[1]: Ident[2,6] value="href"
      value[2]: Delim[6,7] value="="
      value[3]: String[7,14] value="#test" value[8,13]
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
[|href="#test"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[|href="#test"]{color:red}
```

## prints {"mode":"copy"}: code

```
[|href="#test"]{color:red}
```
