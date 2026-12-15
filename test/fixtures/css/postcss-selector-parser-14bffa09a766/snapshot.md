## tokenizes: tokens

```
delim[0,1] whitespace[1,2] delim[2,3] ident[3,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Delim[0,1] value="&"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="."
    prelude[3]: Ident[3,8] value="class"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
& .class {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
& .class{color:red}
```

## prints {"mode":"copy"}: code

```
& .class{color:red}
```
