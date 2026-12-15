## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,10] colon[10,11] whitespace[11,12] hash[12,21|13,21]# semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] semicolon[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,24] block[3,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,21] name="color" name[5,10] value[12,21]
      value: Hash[12,21] value="fff0ffff" id name[13,21]
```

## parses: errors

```
error[25,25]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
.a {
  color: #fff0ffff;
}

```

## prints {"mode":"minify"}: code

```
.a{color:#fff0ff}
```

## prints {"mode":"copy"}: code

```
.a { color: #fff0ffff; };
```
