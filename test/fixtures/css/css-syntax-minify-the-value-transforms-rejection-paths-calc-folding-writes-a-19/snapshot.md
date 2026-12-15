## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,15|10,14] number[15,16]integer whitespace[16,17] delim[17,18] whitespace[18,19] number[19,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="columns" name[2,9] value[10,21]
      value: Function[10,21] name="calc" name[10,14]
        value[0]: Number[15,16] value=1 integer value[15,16]
        value[1]: Whitespace[16,17] value=" "
        value[2]: Delim[17,18] value="-"
        value[3]: Whitespace[18,19] value=" "
        value[4]: Number[19,20] value=1 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  columns: calc(1 - 1);
}

```

## prints {"mode":"minify"}: code

```
a{columns:calc(0)}
```

## prints {"mode":"copy"}: code

```
a{columns:calc(1 - 1)}
```
