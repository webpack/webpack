## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] ident[19,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[5,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,24] name="--bg-color" name[7,17] value[19,24]
      value: Ident[19,24] value="white"
```

## prints {"mode":"beautify"}: code

```
.foo {
  --bg-color: white;
}

```

## prints {"mode":"minify"}: code

```
.foo{--bg-color:white}
```

## prints {"mode":"copy"}: code

```
.foo { --bg-color: white; }
```
