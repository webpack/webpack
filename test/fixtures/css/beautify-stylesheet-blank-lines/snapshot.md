## tokenizes: tokens

```
length 1141, sha256 7e1aabeda3917904
whitespace[0,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] colon[13
…
eger right-curly-bracket[63,64] whitespace[64,66] delim[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,70] colon[70,71] number[71,72]integer right-curly-bracket[72,73] whitespace[73,76] end=76
```

## parses: tree

```
length 2004, sha256 00c347aae893f65d
Stylesheet[0,76]
  rules[0]: QualifiedRule[2,9] block[4,9]
    prelude[0]: Delim[2,3] value="."
    prelude[1]: Ident[3,4] value="a"
    declarations: Declaration[5,8] name="x" name[5,6] value[7,8]
  
…
prelude[0]: Delim[66,67] value="."
    prelude[1]: Ident[67,68] value="h"
    declarations: Declaration[69,72] name="x" name[69,70] value[71,72]
      value: Number[71,72] value=8 integer value[71,72]
```

## prints {"mode":"beautify"}: code

```
.a {
  x: 1;
}
.b {
  x: 2;
}
.c {
  x: 3;
}

.d {
  x: 4;
}

.e {
  x: 5;
}

.f {
  x: 6;
}

.g {
  x: 7;
}
.h {
  x: 8;
}

```

## prints {"mode":"minify"}: code

```
.a{x:1}.b{x:2}.c{x:3}.d{x:4}.e{x:5}.f{x:6}.g{x:7}.h{x:8}
```

## prints {"mode":"copy"}: code

```
"\n\n.a{x:1}.b{x:2}\n.c{x:3}\n\n.d{x:4}\n \t\n.e{x:5}\r\n\r\n.f{x:6}\r\r.g{x:7}\f\f.h{x:8}\n\n\n"
```
