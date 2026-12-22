## tokenizes: tokens

```
length 203264, sha256 05ed5afa801f8fb9
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] function[21,32|21,31] function[32,38|32,37] ident[38,48] whit
…
37,22840] semicolon[22840,22841] ident[22841,22847] colon[22847,22848] dimension[22848,22853|22848,22851|22851,22853]integer right-curly-bracket[22853,22854] right-curly-bracket[22854,22855] end=22855
```

## parses: tree

```
length 399162, sha256 30eb59d9c1d0a416
Stylesheet[0,22855]
  rules: AtRule[0,22855] name="media" name[1,6] block[12,22855]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,6
…
     declarations[1]: Declaration[22841,22853] name="margin" name[22841,22847] value[22848,22853]
        value: Dimension[22848,22853] name="px" value=680 integer name[22851,22853] value[22848,22851]
```

## prints {"mode":"beautify"}: code

```
length 37833, sha256 45ca8c6b725a664d
@media print {
  a {
    color: light-dark(color(display-p3 1 0 0), blue);
  }
  .c0 > d0 {
    color: red;
    margin: 1px;
  }
  .c1 > d1 {
    color: red;
    margin: 2px;
  }
  .c2 > d2 {
    colo
…
: red;
    margin: 677px;
  }
  .c677 > d677 {
    color: red;
    margin: 678px;
  }
  .c678 > d678 {
    color: red;
    margin: 679px;
  }
  .c679 > d679 {
    color: red;
    margin: 680px;
  }
}

```

## prints {"mode":"minify"}: code

```
length 22855, sha256 fee5684b0b9b6bcb
@media print{a{color:light-dark(color(display-p3 1 0 0),blue)}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5p
…
>d674{color:red;margin:675px}.c675>d675{color:red;margin:676px}.c676>d676{color:red;margin:677px}.c677>d677{color:red;margin:678px}.c678>d678{color:red;margin:679px}.c679>d679{color:red;margin:680px}}
```

## prints {"mode":"copy"}: code

```
length 22855, sha256 fee5684b0b9b6bcb
@media print{a{color:light-dark(color(display-p3 1 0 0),blue)}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5p
…
>d674{color:red;margin:675px}.c675>d675{color:red;margin:676px}.c676>d676{color:red;margin:677px}.c677>d677{color:red;margin:678px}.c678>d678{color:red;margin:679px}.c679>d679{color:red;margin:680px}}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 40"]},"convertApproximateColors":true}: code

```
length 22835, sha256 6c0a7a62c45f2f57
@media print{a{color:light-dark(red,blue)}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;m
…
>d674{color:red;margin:675px}.c675>d675{color:red;margin:676px}.c676>d676{color:red;margin:677px}.c677>d677{color:red;margin:678px}.c678>d678{color:red;margin:679px}.c679>d679{color:red;margin:680px}}
```
