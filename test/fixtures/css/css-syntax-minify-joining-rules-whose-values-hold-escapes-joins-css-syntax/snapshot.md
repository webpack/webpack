## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] ident[10,13] string[13,35|14,34] semicolon[35,36] ident[36,39] colon[39,40] number[40,41]integer right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,35] name="margin" name[3,9] value[10,35]
      value[0]: Ident[10,13] value="a\""
      value[1]: String[13,35] value=";color:red}.b{x:1;y:" value[14,34]
    declarations[1]: Declaration[36,41] name="top" name[36,39] value[40,41]
      value: Number[40,41] value=0 integer value[40,41]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: a\" ";color:red}.b{x:1;y:";
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:a\"";color:red}.b{x:1;y:";top:0}
```

## prints {"mode":"copy"}: code

```
.a{margin:a\"";color:red}.b{x:1;y:";top:0}
```
