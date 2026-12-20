## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] string[11,34|12,33] semicolon[34,35] ident[35,45] colon[45,46] url[46,65|50,64] semicolon[65,66] ident[66,69] colon[69,70] number[70,71]integer right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,72] block[2,72]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,34] name="content" name[3,10] value[11,34]
      value: String[11,34] value=";color:red}.b{x:1;y:\"" value[12,33]
    declarations[1]: Declaration[35,65] name="background" name[35,45] value[46,65]
      value: Url[46,65] value="./img'img.png" value[50,64]
    declarations[2]: Declaration[66,71] name="top" name[66,69] value[70,71]
      value: Number[70,71] value=0 integer value[70,71]
```

## prints {"mode":"beautify"}: code

```
.a {
  content: ';color:red}.b{x:1;y:"';
  background: url(./img\'img.png);
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{content:';color:red}.b{x:1;y:"';background:url(./img\'img.png);top:0}
```

## prints {"mode":"copy"}: code

```
.a{content:';color:red}.b{x:1;y:"';background:url(./img\'img.png);top:0}
```
