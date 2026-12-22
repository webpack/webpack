## tokenizes: tokens

```
length 50593, sha256 ee851321335d5b87
delim[0,1] ident[1,32769] left-curly-bracket[32769,32770] delim[32770,32771] ident[32771,32776] left-curly-bracket[32776,32777] ident[32777,32789] colon[32789,32790] ident[32790,32795] whitespace[3279
…
 left-curly-bracket[36710,36711] ident[36711,36714] colon[36714,36715] dimension[36715,36720|36715,36718|36718,36720]integer right-curly-bracket[36720,36721] right-curly-bracket[36721,36722] end=36722
```

## parses: tree

```
length 124579, sha256 710055e647362d45
Stylesheet[0,36722]
  rules: QualifiedRule[0,36722] block[32769,36722]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,32769] value="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
255"
      declarations: Declaration[36711,36720] name="top" name[36711,36714] value[36715,36720]
        value: Dimension[36715,36720] name="px" value=255 integer name[36718,36720] value[36715,36718]
```

## prints {"mode":"beautify"}: code

```
length 40344, sha256 d2aa512aff8220cc
.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
  top: 249px;
  }
  .c250 {
    top: 250px;
  }
  .c251 {
    top: 251px;
  }
  .c252 {
    top: 252px;
  }
  .c253 {
    top: 253px;
  }
  .c254 {
    top: 254px;
  }
  .c255 {
    top: 255px;
  }
}

```

## prints {"mode":"minify"}: code

```
length 36714, sha256 0b59ee205e08841b
.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
:243px}.c244{top:244px}.c245{top:245px}.c246{top:246px}.c247{top:247px}.c248{top:248px}.c249{top:249px}.c250{top:250px}.c251{top:251px}.c252{top:252px}.c253{top:253px}.c254{top:254px}.c255{top:255px}}
```

## prints {"mode":"copy"}: code

```
length 36722, sha256 9178e0cea6d9db7d
.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
:243px}.c244{top:244px}.c245{top:245px}.c246{top:246px}.c247{top:247px}.c248{top:248px}.c249{top:249px}.c250{top:250px}.c251{top:251px}.c252{top:252px}.c253{top:253px}.c254{top:254px}.c255{top:255px}}
```

## prints {"print":"cssMinify","environment":{"browsers":["chrome 100"]}}: code

```
length 1778377, sha256 5cbdc3fde06d153b
.aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
AAA,khgCAAA,khgCAAA,khgCAAA,khgCAAA,khgCAAA,khgCAAA,khgCAAA,khgCAAA"}
── warnings
CSS minification: writing every nested rule out would grow the stylesheet past its size bound, so some are left nested
```
