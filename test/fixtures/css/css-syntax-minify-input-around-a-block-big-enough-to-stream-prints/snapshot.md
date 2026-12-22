## tokenizes: tokens

```
length 203298, sha256 67d97e84ac475d28
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,1
…
42,22845] semicolon[22845,22846] ident[22846,22852] colon[22852,22853] dimension[22853,22858|22853,22856|22856,22858]integer right-curly-bracket[22858,22859] right-curly-bracket[22859,22860] end=22860
```

## parses: tree

```
length 399081, sha256 863f8ff26cf49286
Stylesheet[0,22860]
  rules: AtRule[0,22860] name="supports" name[1,9] block[15,22860]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,
…
     declarations[1]: Declaration[22846,22858] name="margin" name[22846,22852] value[22853,22858]
        value: Dimension[22853,22858] name="px" value=680 integer name[22856,22858] value[22853,22856]
```

## prints {"mode":"beautify"}: code

```
length 37859, sha256 2a4aee8323473724
@supports (a: b) {
  .p {
    @media print {
      display: -webkit-flex;
      display: flex;
    }
  }
  .c0 > d0 {
    color: red;
    margin: 1px;
  }
  .c1 > d1 {
    color: red;
    margin: 2px;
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
length 22859, sha256 0d9ef5102a7e089a
@supports(a:b){.p{@media print{display:-webkit-flex;display:flex}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margi
…
>d674{color:red;margin:675px}.c675>d675{color:red;margin:676px}.c676>d676{color:red;margin:677px}.c677>d677{color:red;margin:678px}.c678>d678{color:red;margin:679px}.c679>d679{color:red;margin:680px}}
```

## prints {"mode":"copy"}: code

```
length 22860, sha256 985bf43c60d50089
@supports (a:b){.p{@media print{display:-webkit-flex;display:flex}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;marg
…
>d674{color:red;margin:675px}.c675>d675{color:red;margin:676px}.c676>d676{color:red;margin:677px}.c677>d677{color:red;margin:678px}.c678>d678{color:red;margin:679px}.c679>d679{color:red;margin:680px}}
```

## prints {"mode":"minify","environment":{"browsers":["ie 9"]}}: code

```
length 22858, sha256 289792b005d721d2
@supports(a:b){.p{@media print{display:-ms-flexbox;display:flex}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin
…
>d674{color:red;margin:675px}.c675>d675{color:red;margin:676px}.c676>d676{color:red;margin:677px}.c677>d677{color:red;margin:678px}.c678>d678{color:red;margin:679px}.c679>d679{color:red;margin:680px}}
```
