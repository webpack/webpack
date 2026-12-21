## tokenizes: tokens

```
length 257740, sha256 3e8be432d4f1f8ac
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,8] colon[8,9] function[9,14|9,13] dimension[14,17|14,15|15,17]integer whitespace[17,18] delim[18,19] whitespace
…
730,28734|28731,28734] comma[28734,28735] ident[28735,28739] right-parenthesis[28739,28740] right-curly-bracket[28740,28741] right-curly-bracket[28741,28742] right-curly-bracket[28742,28743] end=28743
```

## parses: tree

```
length 503514, sha256 3f7bcb238a443524
Stylesheet[0,28743]
  rules: QualifiedRule[0,28741] block[2,28741]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,81] block[4,81]
      prelude
…
alue[3]: Comma[28729,28730] value=","
        value[4]: Hash[28730,28734] value="123" name[28731,28734]
        value[5]: Comma[28734,28735] value=","
        value[6]: Ident[28735,28739] value="blue"
```

## parses: errors

```
warning[28670,28671]:unexpected-right-curly-bracket warning[28707,28708]:unexpected-right-curly-bracket warning[28741,28742]:unexpected-right-curly-bracket warning[28742,28743]:unexpected-right-curly-bracket error[28743,28743]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
length 47531, sha256 33e7e5ae055a5d92
.p {
  a {
    top: calc(1px + 1%);
    right: anchor(top);
    bottom: calc(1px + 1%);
    left: anchor(top);
  }
  .c0 > d0 {
    color: red;
    margin: 1px;
  }
  .c1 > d1 {
    color: red;
    ma
…
  .c849 > d849 {
    color: red;
    margin: 850px;
  }
  @media print {
    a {
      co;
    }
    lor: color-mix(in srgb, #123, red);
  }
  a {
    co;
  }
  lor: color-mix(in srgb, #123, blue);
}

```

## prints {"mode":"minify"}: code

```
length 28697, sha256 afd53e2bdaaadf54
.p{a{inset:calc(1px + 1%)anchor(top)}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin
…
gin:847px}.c847>d847{color:red;margin:848px}.c848>d848{color:red;margin:849px}.c849>d849{color:red;margin:850px}@media print{a{co}lor:color-mix(in srgb,#123,red)}a{co}lor:color-mix(in srgb,#123,blue)}
```

## prints {"mode":"copy"}: code

```
length 28743, sha256 3cf1a170f1a3211f
.p{a{top:calc(1px + 1%);right:anchor(top);bottom:calc(1px + 1%);left:anchor(top)}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{
…
n:847px}.c847>d847{color:red;margin:848px}.c848>d848{color:red;margin:849px}.c849>d849{color:red;margin:850px}@media print{a{co}lor:color-mix(in srgb,#123,red)}a{co}lor:color-mix(in srgb,#123,blue)}}}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]},"convertLengthUnits":true}: code

```
length 28650, sha256 32bad41a5c81c782
.p{a{inset:calc(1px + 1%)anchor(top)}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin
…
lor:red;margin:53pc}.c848>d848{color:red;margin:849px}.c849>d849{color:red;margin:850px}@media print{a{co}lor:#88111a;lor:color-mix(in srgb,#123,red)}a{co}lor:#091199;lor:color-mix(in srgb,#123,blue)}
```
