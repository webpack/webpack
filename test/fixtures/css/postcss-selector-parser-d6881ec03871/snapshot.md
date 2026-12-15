## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,10] whitespace[10,11] ident[11,12] whitespace[12,14] right-square-bracket[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude: SimpleBlock[0,15] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,10] value="TEsT"
      value[3]: Whitespace[10,11] value=" "
      value[4]: Ident[11,12] value="i"
      value[5]: Whitespace[12,14] value="  "
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
[href="TEsT" i] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=TEsT i]{color:red}
```

## prints {"mode":"copy"}: code

```
[href=TEsT i  ]{color:red}
```
