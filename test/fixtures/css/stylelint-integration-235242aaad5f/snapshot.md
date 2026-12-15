## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] error[18,18]:eof-in-string string[11,18|12,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="color" name[4,9] value[11,18]
      value: String[11,18] value="red; }" value[12,18]
```

## parses: errors

```
error[18,18]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  color: "red; }";
}

```

## prints {"mode":"minify"}: code

```
a{color:"red; }"}
```

## prints {"mode":"copy"}: code

```
a { color: 'red; }
```
