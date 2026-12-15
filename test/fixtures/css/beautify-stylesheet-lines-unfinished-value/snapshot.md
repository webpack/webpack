## tokenizes: tokens

```
length 658809, sha256 6b5d6ae6c4c83b8b
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,18] left-curly-bracket[18,19] 
…
8,53789] colon[53789,53790] number[53790,53794]integer right-curly-bracket[53794,53795] ident[53795,53798] colon[53798,53799] error[53803,53803]:eof-in-string string[53799,53803|53800,53803] end=53803
```

## parses: tree

```
length 1279866, sha256 d20101fdcb3055ce
Stylesheet[0,53803]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value=
…
,53794] value=3999 integer value[53790,53794]
    declarations: Declaration[53795,53803] name="--x" name[53795,53798] value[53799,53803]
      value: String[53799,53803] value="foo" value[53800,53803]
```

## prints {"mode":"beautify"}: code

```
length 109821, sha256 52ad4c5d8265ce2e
a {
  color: red;
}
.b {
  .n0 {
    x: 0;
  }
  .n1 {
    x: 1;
  }
  .n2 {
    x: 2;
  }
  .n3 {
    x: 3;
  }
  .n4 {
    x: 4;
  }
  .n5 {
    x: 5;
  }
  .n6 {
    x: 6;
  }
  .n7 {
    x: 7;
  }
…
   x: 3993;
  }
  .n3994 {
    x: 3994;
  }
  .n3995 {
    x: 3995;
  }
  .n3996 {
    x: 3996;
  }
  .n3997 {
    x: 3997;
  }
  .n3998 {
    x: 3998;
  }
  .n3999 {
    x: 3999;
  }
  --x: "foo";
}

```

## prints {"mode":"minify"}: code

```
length 53803, sha256 818b5e078cde0993
a{color:red}.b{.n0{x:0}.n1{x:1}.n2{x:2}.n3{x:3}.n4{x:4}.n5{x:5}.n6{x:6}.n7{x:7}.n8{x:8}.n9{x:9}.n10{x:10}.n11{x:11}.n12{x:12}.n13{x:13}.n14{x:14}.n15{x:15}.n16{x:16}.n17{x:17}.n18{x:18}.n19{x:19}.n20{
…
86{x:3986}.n3987{x:3987}.n3988{x:3988}.n3989{x:3989}.n3990{x:3990}.n3991{x:3991}.n3992{x:3992}.n3993{x:3993}.n3994{x:3994}.n3995{x:3995}.n3996{x:3996}.n3997{x:3997}.n3998{x:3998}.n3999{x:3999}--x:"foo
```

## prints {"mode":"copy"}: code

```
length 53803, sha256 818b5e078cde0993
a{color:red}.b{.n0{x:0}.n1{x:1}.n2{x:2}.n3{x:3}.n4{x:4}.n5{x:5}.n6{x:6}.n7{x:7}.n8{x:8}.n9{x:9}.n10{x:10}.n11{x:11}.n12{x:12}.n13{x:13}.n14{x:14}.n15{x:15}.n16{x:16}.n17{x:17}.n18{x:18}.n19{x:19}.n20{
…
86{x:3986}.n3987{x:3987}.n3988{x:3988}.n3989{x:3989}.n3990{x:3990}.n3991{x:3991}.n3992{x:3992}.n3993{x:3993}.n3994{x:3994}.n3995{x:3995}.n3996{x:3996}.n3997{x:3997}.n3998{x:3998}.n3999{x:3999}--x:"foo
```

## parses: errors

```
error[53803,53803]:eof-in-string
```
