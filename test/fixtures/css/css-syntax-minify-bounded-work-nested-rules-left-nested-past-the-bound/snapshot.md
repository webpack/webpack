## tokenizes: tokens

```
length 199780, sha256 5f7416195b937e06
delim[0,1] ident[1,16385] left-curly-bracket[16385,16386] delim[16386,16387] ident[16387,16389] left-curly-bracket[16389,16390] ident[16390,16393] colon[16393,16394] dimension[16394,16397|16394,16395|
…
 left-curly-bracket[32586,32587] ident[32587,32590] colon[32590,32591] dimension[32591,32597|32591,32595|32595,32597]integer right-curly-bracket[32597,32598] right-curly-bracket[32598,32599] end=32599
```

## parses: tree

```
length 379793, sha256 d69d05de9cdcd3b4
Stylesheet[0,32599]
  rules: QualifiedRule[0,32599] block[16385,32599]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,16385] value="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
23"
      declarations: Declaration[32587,32597] name="top" name[32587,32590] value[32591,32597]
        value: Dimension[32591,32597] name="px" value=1023 integer name[32595,32597] value[32591,32595]
```

## prints {"mode":"beautify"}: code

```
length 46938, sha256 16cf47b84f280ea7
.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
;
  }
  .c1018 {
    top: 1018px;
  }
  .c1019 {
    top: 1019px;
  }
  .c1020 {
    top: 1020px;
  }
  .c1021 {
    top: 1021px;
  }
  .c1022 {
    top: 1022px;
  }
  .c1023 {
    top: 1023px;
  }
}

```

## prints {"mode":"minify"}: code

```
length 32597, sha256 889bf38534a027bc
.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
}.c1013{top:1013px}.c1014{top:1014px}.c1015{top:1015px}.c1016{top:1016px}.c1017{top:1017px}.c1018{top:1018px}.c1019{top:1019px}.c1020{top:1020px}.c1021{top:1021px}.c1022{top:1022px}.c1023{top:1023px}}
```

## prints {"mode":"copy"}: code

```
length 32599, sha256 5a95ffcb770812e1
.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
}.c1013{top:1013px}.c1014{top:1014px}.c1015{top:1015px}.c1016{top:1016px}.c1017{top:1017px}.c1018{top:1018px}.c1019{top:1019px}.c1020{top:1020px}.c1021{top:1021px}.c1022{top:1022px}.c1023{top:1023px}}
```

## prints {"print":"cssMinify","environment":{"browsers":["chrome 100"]}}: code

```
length 1622872, sha256 fceb226207ea6c9d
.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
AAA,ohgBAAA,ohgBAAA,ohgBAAA,ohgBAAA,ohgBAAA,ohgBAAA,ohgBAAA,ohgBAAA"}
── warnings
CSS minification: writing every nested rule out would grow the stylesheet past its size bound, so some are left nested
```
