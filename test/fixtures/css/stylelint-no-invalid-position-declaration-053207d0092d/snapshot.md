## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,15] semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,15]
      value: Ident[11,15] value="blue"
```

## parses: errors

```
error[30,30]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
a{color:blue}
```

## prints {"mode":"copy"}: code

```
a { color: blue; }
color: red;
```
