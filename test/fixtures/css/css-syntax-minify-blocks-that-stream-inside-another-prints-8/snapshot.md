## tokenizes: tokens

```
length 616772, sha256 c0a7edfc35fb35f2
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,17] comma[17,18] semicolon[18,19] ident[
…
09,70712] semicolon[70712,70713] ident[70713,70719] colon[70719,70720] dimension[70720,70726|70720,70724|70724,70726]integer right-curly-bracket[70726,70727] right-curly-bracket[70727,70728] end=70728
```

## parses: tree

```
length 1198036, sha256 0b31a2c983aec41a
Stylesheet[0,70728]
  rules: AtRule[0,70728] name="supports" name[1,9] block[15,70728]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,
…
    declarations[1]: Declaration[70713,70726] name="margin" name[70713,70719] value[70720,70726]
        value: Dimension[70720,70726] name="px" value=2000 integer name[70724,70726] value[70720,70724]
```

## parses: errors

```
warning[18,19]:missing-qualified-rule-block warning[28,29]:missing-qualified-rule-block warning[37,38]:missing-qualified-rule-block warning[47,48]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
length 114806, sha256 1b74684b3d1567b4
@supports (a: b) {
  B,;
  A,
  B {
    c: ;
  }
  B,;
  B {
    c: 1;
  }
  B,;
  A,
  B {
    c: ;
  }
  B,;
  B {
    c: 1;
  }
  .c0 > d0 {
    color: red;
    margin: 1px;
  }
  .c1 > d1 {
    co
…
 margin: 1997px;
  }
  .c1997 > d1997 {
    color: red;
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

```

## prints {"mode":"minify"}: code

```
length 70704, sha256 e6e9435b87f192b9
@supports(a:b){B,;B,;B,;B{c:1}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c
…
margin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}
```

## prints {"mode":"copy"}: code

```
length 70728, sha256 ac49e22dc3abe27a
@supports (a:b){B,;A,B{C:}B,;B{C:1}B,;A,B{C:}B,;B{C:1}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5
…
margin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}
```

## prints {"mode":"minify","environment":{"browsers":["opera 12"]},"mergeDistantRules":true}: code

```
length 70704, sha256 e6e9435b87f192b9
@supports(a:b){B,;B,;B,;B{c:1}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c
…
margin:1995px}.c1995>d1995{color:red;margin:1996px}.c1996>d1996{color:red;margin:1997px}.c1997>d1997{color:red;margin:1998px}.c1998>d1998{color:red;margin:1999px}.c1999>d1999{color:red;margin:2000px}}
```
