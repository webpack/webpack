## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] whitespace[8,9] delim[9,10] ident[10,19] whitespace[19,20] left-parenthesis[20,21] right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="--var" name[2,7] value[9,22]
      value[0]: Delim[9,10] value="!"
      value[1]: Ident[10,19] value="important"
      value[2]: Whitespace[19,20] value=" "
      value[3]: SimpleBlock[20,22] value="("
```

## prints {"mode":"beautify"}: code

```
a {
  --var: !important ();
}

```

## prints {"mode":"minify"}: code

```
a{--var:!important ()}
```

## prints {"mode":"copy"}: code

```
a{--var: !important ()}
```
