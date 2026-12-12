## tokenizes: tokens

```
length 650968, sha256 e711c6e94ffec9a2
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] delim[11,12] ident[12,14] left-curly-bracket[14,15] ident[15,18] colon[18,19] dimension[19,22|19,20|20,22]integer right-curly-
…
,59064|59061,59062|59062,59064]integer whitespace[59064,59065] ident[59065,59070] whitespace[59070,59071] ident[59071,59075] right-curly-bracket[59075,59076] right-curly-bracket[59076,59077] end=59077
```

## parses: tree

```
length 1201220, sha256 3e70f38575904a4d
Stylesheet[0,59077]
  rules: AtRule[0,59077] name="media" name[1,6] block[10,59077]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,23]
…
    value[1]: Whitespace[59064,59065] value=" "
        value[2]: Ident[59065,59070] value="solid"
        value[3]: Whitespace[59070,59071] value=" "
        value[4]: Ident[59071,59075] value="blue"
```

## prints {"mode":"beautify"}: code

```
length 106719, sha256 b7f920a336344897
@media all {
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
  .f7
…
 3398px;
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
  b:hover {
    color: red;
    outline: 1px solid blue;
  }
}
```

## prints {"mode":"minify"}: code

```
length 59044, sha256 0f4d1562f619b5c1
@media all{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.f14{top:15p
…
392px}.f3392{top:3393px}.f3393{top:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}a:hover,b:hover{color:red;outline:1px solid blue}}
```

## prints {"mode":"copy"}: code

```
length 59077, sha256 3ff1c8c236ee4e4c
@media all{.f0{top:1px}.f1{top:2px}.f2{top:3px}.f3{top:4px}.f4{top:5px}.f5{top:6px}.f6{top:7px}.f7{top:8px}.f8{top:9px}.f9{top:10px}.f10{top:11px}.f11{top:12px}.f12{top:13px}.f13{top:14px}.f14{top:15p
…
p:3394px}.f3394{top:3395px}.f3395{top:3396px}.f3396{top:3397px}.f3397{top:3398px}.f3398{top:3399px}.f3399{top:3400px}a:hover{color:red;outline:1px solid blue}b:hover{color:red;outline:1px solid blue}}
```
