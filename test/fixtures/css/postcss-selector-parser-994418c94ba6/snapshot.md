## tokenizes: tokens

```
delim[0,1] delim[1,2] ident[2,7] comma[7,8] delim[8,9] delim[9,10] ident[10,15] comma[15,16] delim[16,17] delim[17,18] ident[18,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,7] value="class"
    prelude[3]: Comma[7,8] value=","
    prelude[4]: Delim[8,9] value="*"
    prelude[5]: Delim[9,10] value="."
    prelude[6]: Ident[10,15] value="class"
    prelude[7]: Comma[15,16] value=","
    prelude[8]: Delim[16,17] value="*"
    prelude[9]: Delim[17,18] value="."
    prelude[10]: Ident[18,23] value="class"
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
*.class,
*.class,
*.class {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.class{color:red}
```

## prints {"mode":"copy"}: code

```
*.class,*.class,*.class{color:red}
```
