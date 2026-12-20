## tokenizes: tokens

```
ident[0,4] delim[4,5] whitespace[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[6,17]
    prelude[0]: Ident[0,4] value="boom"
    prelude[1]: Delim[4,5] value="!"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
boom! {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
boom!{color:red}
```

## prints {"mode":"copy"}: code

```
boom! {color:red}
```
