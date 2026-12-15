## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,16] delim[16,17] string[17,56|18,55] right-square-bracket[56,57] left-curly-bracket[57,58] ident[58,63] colon[63,64] ident[64,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[57,68]
    prelude: SimpleBlock[0,57] value="["
      value[0]: Ident[1,16] value="data-weird-attr"
      value[1]: Delim[16,17] value="="
      value[2]: String[17,56] value="Something=weird SomethingElse=weirder" value[18,55]
    declarations: Declaration[58,67] name="color" name[58,63] value[64,67]
      value: Ident[64,67] value="red"
```

## prints {"mode":"beautify"}: code

```
[data-weird-attr="Something=weird SomethingElse=weirder"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[data-weird-attr="Something=weird SomethingElse=weirder"]{color:red}
```

## prints {"mode":"copy"}: code

```
[data-weird-attr="Something=weird SomethingElse=weirder"]{color:red}
```
