## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] url[14,33|18,32] semicolon[33,34] ident[34,41] colon[41,42] string[42,65|43,64] semicolon[65,66] ident[66,69] colon[69,70] number[70,71]integer right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,72] block[2,72]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,33] name="background" name[3,13] value[14,33]
      value: Url[14,33] value="./img'img.png" value[18,32]
    declarations[1]: Declaration[34,65] name="content" name[34,41] value[42,65]
      value: String[42,65] value=";color:red}.b{x:1;y:\"" value[43,64]
    declarations[2]: Declaration[66,71] name="top" name[66,69] value[70,71]
      value: Number[70,71] value=0 integer value[70,71]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(./img\'img.png);
  content: ';color:red}.b{x:1;y:"';
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{content:';color:red}.b{x:1;y:"';background:url(./img\'img.png);top:0}
```

## prints {"mode":"copy"}: code

```
.a{background:url(./img\'img.png);content:';color:red}.b{x:1;y:"';top:0}
```
