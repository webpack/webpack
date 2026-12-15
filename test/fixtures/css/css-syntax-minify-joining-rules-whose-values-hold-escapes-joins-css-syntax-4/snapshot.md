## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] url[10,19|14,18] string[19,41|20,40] semicolon[41,42] ident[42,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,41] name="margin" name[3,9] value[10,41]
      value[0]: Url[10,19] value="a\"b" value[14,18]
      value[1]: String[19,41] value=";color:red}.b{x:1;y:" value[20,40]
    declarations[1]: Declaration[42,47] name="top" name[42,45] value[46,47]
      value: Number[46,47] value=0 integer value[46,47]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: url(a\"b) ";color:red}.b{x:1;y:";
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:url(a\"b)";color:red}.b{x:1;y:";top:0}
```

## prints {"mode":"copy"}: code

```
.a{margin:url(a\"b)";color:red}.b{x:1;y:";top:0}
```
