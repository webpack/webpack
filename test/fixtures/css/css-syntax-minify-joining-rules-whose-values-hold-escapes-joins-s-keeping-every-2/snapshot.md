## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] url[14,33|18,32] semicolon[33,34] ident[34,41] colon[41,42] string[42,65|43,64] right-curly-bracket[65,66] delim[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,72] colon[72,73] number[73,74]integer right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules[0]: QualifiedRule[0,66] block[2,66]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,33] name="background" name[3,13] value[14,33]
      value: Url[14,33] value="./img'img.png" value[18,32]
    declarations[1]: Declaration[34,65] name="content" name[34,41] value[42,65]
      value: String[42,65] value=";color:red}.b{x:1;y:\"" value[43,64]
  rules[1]: QualifiedRule[66,75] block[68,75]
    prelude[0]: Delim[66,67] value="."
    prelude[1]: Ident[67,68] value="a"
    declarations: Declaration[69,74] name="top" name[69,72] value[73,74]
      value: Number[73,74] value=0 integer value[73,74]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: url(./img\'img.png);
  content: ';color:red}.b{x:1;y:"';
}
.a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{content:';color:red}.b{x:1;y:"';background:url(./img\'img.png);top:0}
```

## prints {"mode":"minify","transforms":{"reorderDeclarations":false}}: code

```
.a{background:url(./img\'img.png);content:';color:red}.b{x:1;y:"';top:0}
```

## prints {"mode":"minify","transforms":{"reorderDeclarations":true}}: code

```
.a{content:';color:red}.b{x:1;y:"';background:url(./img\'img.png);top:0}
```

## prints {"mode":"copy"}: code

```
.a{background:url(./img\'img.png);content:';color:red}.b{x:1;y:"'}.a{top:0}
```
