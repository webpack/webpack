## tokenizes: tokens

```
length 2206, sha256 4fc3eb015ac8ff19
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] delim[12,13] ident[13,15] left-curly-
…
192] delim[192,193] ident[193,195] left-curly-bracket[195,196] ident[196,200] colon[200,201] dimension[201,204|201,202|202,204]integer right-curly-bracket[204,205] right-curly-bracket[205,206] end=206
```

## parses: tree

```
length 4439, sha256 58cde0cb8e80c938
Stylesheet[0,206]
  rules[0]: QualifiedRule[0,144] block[2,144]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,12] block[5,12]
      prelude[0]
…
alue: Dimension[201,204] name="px" value=2 integer name[202,204] value[201,202]
    declarations: Declaration[156,165] name="color" name[156,161] value[162,165]
      value: Ident[162,165] value="red"
```

## prints {"mode":"beautify"}: code

```
length 416, sha256 61ed379a98158ad7
.p {
  .a {
    top: 0;
  }
  .c0 {
    z-index: 0;
  }
  .c1 {
    z-index: 1;
  }
  .c2 {
    z-index: 2;
  }
  .c3 {
    z-index: 3;
  }
  color: red;
  .c0 {
    z-index: 0;
  }
  .c1 {
    z-inde
…
{
    z-index: 2;
  }
  .c3 {
    z-index: 3;
  }
  .a {
    top: 0;
  }
}
.q {
  .b {
    top: 0;
  }
  color: red;
  .d0 {
    left: 0px;
  }
  .d1 {
    left: 1px;
  }
  .d2 {
    left: 2px;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{color:red;.c0{z-index:0}.c1{z-index:1}.c2{z-index:2}.c3{z-index:3}.a{top:0}}.q{.b{top:0}color:red;.d0{left:0}.d1{left:1px}.d2{left:2px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
.p .a{top:0}.p{color:red}.p .c0{z-index:0}.p .c1{z-index:1}.p .c2{z-index:2}.p .c3{z-index:3}.p .a,.q .b{top:0}.q{color:red}.q .d0{left:0}.q .d1{left:1px}.q .d2{left:2px}
```

## prints {"mode":"copy"}: code

```
.p{.a{top:0}.c0{z-index:0}.c1{z-index:1}.c2{z-index:2}.c3{z-index:3}color:red;.c0{z-index:0}.c1{z-index:1}.c2{z-index:2}.c3{z-index:3}.a{top:0}}.q{.b{top:0}color:red;.d0{left:0px}.d1{left:1px}.d2{left:2px}}
```
