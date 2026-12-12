## tokenizes: tokens

```
length 650990, sha256 9f2e5df924e5a9c3
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,6] left-curly-bracket[6,7] ident[7,10] colon[10,11] dimension[11,14|11,12|12,14]integer right-curly-bracket[14,15] delim[15,16] ident[1
…
,59060|59057,59058|59058,59060]integer whitespace[59060,59061] ident[59061,59066] whitespace[59066,59067] ident[59067,59071] right-curly-bracket[59071,59072] right-curly-bracket[59072,59073] end=59073
```

## parses: tree

```
length 1201306, sha256 c2528caf76abf4e6
Stylesheet[0,59073]
  rules: QualifiedRule[0,59073] block[2,59073]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,15] block[6,15]
      prelude
…
  value[4]: Ident[59067,59071] value="blue"
    declarations: Declaration[59027,59030] name="q" name[59027,59028] value[59029,59030]
      value: Number[59029,59030] value=2 integer value[59029,59030]
```

## prints {"mode":"beautify"}: code

```
length 106719, sha256 3de2f2a9ce20f626
.p {
  .f0 {
    top: 1px;
  }
  .f1 {
    top: 2px;
  }
  .f2 {
    top: 3px;
  }
  .f3 {
    top: 4px;
  }
  .f4 {
    top: 5px;
  }
  .f5 {
    top: 6px;
  }
  .f6 {
    top: 7px;
  }
  .f7 {
    t
…

  }
  .f3398 {
    top: 3399px;
  }
  .f3399 {
    top: 3400px;
  }
  a:hover {
    color: red;
    outline: 1px solid blue;
  }
  q: 2;
  b:hover {
    color: red;
    outline: 1px solid blue;
  }
}
```

## prints {"mode":"minify"}: code

```
length 59073, sha256 19a2586584a20090
.p{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.f14{top:15px}.f15{t
…
94px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}a:hover{color:red;outline:1px solid blue}q:2;b:hover{color:red;outline:1px solid blue}}
```

## prints {"mode":"copy"}: code

```
length 59073, sha256 19a2586584a20090
.p{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.f14{top:15px}.f15{t
…
94px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}a:hover{color:red;outline:1px solid blue}q:2;b:hover{color:red;outline:1px solid blue}}
```
