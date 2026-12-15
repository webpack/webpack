## tokenizes: tokens

```
delim[0,1] whitespace[1,3] delim[3,4] ident[4,9] whitespace[9,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Delim[0,1] value="&"
    prelude[1]: Whitespace[1,3] value="  "
    prelude[2]: Delim[3,4] value="."
    prelude[3]: Ident[4,9] value="class"
    prelude[4]: Whitespace[9,11] value="  "
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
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
&  .class  {color:red}
```
