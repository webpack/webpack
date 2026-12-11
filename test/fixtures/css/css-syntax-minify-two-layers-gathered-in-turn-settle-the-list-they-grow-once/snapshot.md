## tokenizes: tokens

```
length 4816, sha256 7a3753b0bf7fa5d8
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] right-curly-
…
-curly-bracket[431,432] delim[432,433] ident[433,434] left-curly-bracket[434,435] ident[435,438] colon[438,439] number[439,440]integer right-curly-bracket[440,441] right-curly-bracket[441,442] end=442
```

## parses: tree

```
length 8228, sha256 c10b1c63296f27c2
Stylesheet[0,442]
  rules[0]: AtRule[0,25] name="layer" name[1,6] block[8,25]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,24] block[13,24]
…
433] value="."
      prelude[1]: Ident[433,434] value="y"
      declarations: Declaration[435,440] name="top" name[435,438] value[439,440]
        value: Number[439,440] value=0 integer value[439,440]
```

## prints {"mode":"beautify"}: code

```
length 745, sha256 44c8ddc864f22943
@layer a {
  .a10 {
    color: red;
  }
}@layer b {
  .b10 {
    color: red;
  }
}@layer a {
  .a9 {
    color: red;
  }
}@layer b {
  .b9 {
    color: red;
  }
}@layer a {
  .a8 {
    color: red;
  }
…
yer b {
  .d2 {
    top: 0;
  }
}@layer a {
  .c1 {
    color: red;
  }
}@layer b {
  .d1 {
    top: 0;
  }
}@layer a {
  .c1,.c2 {
    color: blue;
  }
}@layer c {}@layer c {
  .y {
    top: 0;
  }
}
```

## prints {"mode":"minify"}: code

```
@layer a{.a10,.a7,.a8,.a9{color:red}.x{top:0}.c1,.c2,.c3{color:red}.c1,.c2{color:blue}}@layer b{.b10,.b7,.b8,.b9{color:red}.b9,.d1,.d2,.d3{top:0}}@layer c{.y{top:0}}
```

## prints {"mode":"copy"}: code

```
length 442, sha256 ba0847cd2e778da8
@layer a{.a10{color:red}}@layer b{.b10{color:red}}@layer a{.a9{color:red}}@layer b{.b9{color:red}}@layer a{.a8{color:red}}@layer b{.b8{color:red}}@layer a{.a7{color:red}}@layer b{.b7{color:red}}@layer
…
b9{top:0}}@layer a{.c3{color:red}}@layer b{.d3{top:0}}@layer a{.c2{color:red}}@layer b{.d2{top:0}}@layer a{.c1{color:red}}@layer b{.d1{top:0}}@layer a{.c1,.c2{color:blue}}@layer c{}@layer c{.y{top:0}}
```
