## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] delim[6,7] ident[7,11] delim[11,12] string[12,19|13,18] right-square-bracket[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude: SimpleBlock[0,20] value="["
      value[0]: Ident[1,6] value="xlink"
      value[1]: Delim[6,7] value="|"
      value[2]: Ident[7,11] value="href"
      value[3]: Delim[11,12] value="="
      value[4]: String[12,19] value="#test" value[13,18]
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
[xlink|href="#test"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[xlink|href="#test"]{color:red}
```

## prints {"mode":"copy"}: code

```
[xlink|href="#test"]{color:red}
```
