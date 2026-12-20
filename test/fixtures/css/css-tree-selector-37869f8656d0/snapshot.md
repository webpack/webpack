## tokenizes: tokens

```
left-square-bracket[0,1] delim[1,2] delim[2,3] ident[3,7] delim[7,8] string[8,15|9,14] right-square-bracket[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude: SimpleBlock[0,16] value="["
      value[0]: Delim[1,2] value="*"
      value[1]: Delim[2,3] value="|"
      value[2]: Ident[3,7] value="href"
      value[3]: Delim[7,8] value="="
      value[4]: String[8,15] value="#test" value[9,14]
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
[*|href="#test"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[*|href="#test"]{color:red}
```

## prints {"mode":"copy"}: code

```
[*|href="#test"]{color:red}
```
