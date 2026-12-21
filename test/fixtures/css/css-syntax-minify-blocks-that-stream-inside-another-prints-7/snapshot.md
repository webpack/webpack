## tokenizes: tokens

```
length 616773, sha256 9a227fc06cab91bd
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] at-keyword[16,22|17,22] whitespace[22,23] left-pa
…
19,70722] semicolon[70722,70723] ident[70723,70729] colon[70729,70730] dimension[70730,70736|70730,70734|70734,70736]integer right-curly-bracket[70736,70737] right-curly-bracket[70737,70738] end=70738
```

## parses: tree

```
length 1270091, sha256 c81a8f1aff664c49
Stylesheet[0,70738]
  rules: AtRule[0,70738] name="supports" name[1,9] block[15,70738]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,
…
declarations[1]: Declaration[70723,70736] name="margin" name[70723,70729] value[70730,70736]
            value: Dimension[70730,70736] name="px" value=2000 integer name[70734,70736] value[70730,70734]
```

## prints {"mode":"beautify"}: code

```
length 146814, sha256 31feb9d98fbfce6c
@supports (a: b) {
  @scope (.x) {
    @layer l {
    }
     {
    }
    @scope (.x) {
      @layer l {
      }
       {
      }
      .c0 > d0 {
        color: red;
        margin: 1px;
      }
     
…
 red;
        margin: 1998px;
      }
      .c1998 > d1998 {
        color: red;
        margin: 1999px;
      }
      .c1999 > d1999 {
        color: red;
        margin: 2000px;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
length 70733, sha256 cfe939a8010b42f9
@supports(a:b){@scope(.x){@layer l{}@scope(.x){@layer l{}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5
…
rgin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}}}
```

## prints {"mode":"copy"}: code

```
length 70738, sha256 2a23213a857fe326
@supports (a:b){@scope (.x){@layer l{}{}@scope (.x){@layer l{}{}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:
…
margin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}
```

## prints {"mode":"minify","environment":{"browsers":["ie 9"]},"convertApproximateColors":true}: code

```
length 70733, sha256 cfe939a8010b42f9
@supports(a:b){@scope(.x){@layer l{}@scope(.x){@layer l{}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5
…
rgin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}}}
```
