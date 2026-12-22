## tokenizes: tokens

```
length 176907, sha256 b672a0e3401288ec
delim[0,1] ident[1,2] left-curly-bracket[2,3] right-parenthesis[3,4] right-curly-bracket[4,5] right-curly-bracket[5,6] delim[6,7] ident[7,9] delim[9,10] ident[10,12] left-curly-bracket[12,13] ident[13
…
0] left-curly-bracket[19940,19941] ident[19941,19942] colon[19942,19943] ident[19943,19944] right-curly-bracket[19944,19945] right-curly-bracket[19945,19946] right-curly-bracket[19946,19947] end=19947
```

## parses: tree

```
length 337412, sha256 05eae624e280656f
Stylesheet[0,19947]
  rules[0]: QualifiedRule[0,5] block[2,5]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
  rules[1]: QualifiedRule[5,34] block[12,34]
    prelude[0]: Rig
…
5] block[19940,19945]
      prelude: Ident[19939,19940] value="g"
      declarations: Declaration[19941,19944] name="h" name[19941,19942] value[19943,19944]
        value: Ident[19943,19944] value="i"
```

## parses: errors

```
warning[4,5]:unexpected-right-curly-bracket warning[5,6]:unexpected-right-curly-bracket warning[19946,19947]:unexpected-right-curly-bracket error[19947,19947]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
length 28325, sha256 852bd8e04907c474
.p {
  );
}
}.c0 > d0 {
  color: red;
  margin: 1px;
}
.c1 > d1 {
  color: red;
  margin: 2px;
}
.c2 > d2 {
  color: red;
  margin: 3px;
}
.c3 > d3 {
  color: red;
  margin: 4px;
}
.c4 > d4 {
  color:
…
red;
  margin: 593px;
}
.c593 > d593 {
  color: red;
  margin: 594px;
}
.c594 > d594 {
  color: red;
  margin: 595px;
}
@layer x {
  a {
    b: c;
  }
}
d {
  e: f;
}
@layer x {
  g {
    h: i;
  }
}

```

## prints {"mode":"minify"}: code

```
length 19936, sha256 eb3b6f9f75c91a56
.p{)}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7p
…
x}.c590>d590{color:red;margin:591px}.c591>d591{color:red;margin:592px}.c592>d592{color:red;margin:593px}.c593>d593{color:red;margin:594px}.c594>d594{color:red;margin:595px}@layer x{a{b:c}g{h:i}}d{e:f}
```

## prints {"mode":"copy"}: code

```
length 19947, sha256 4c21481177b09183
.p{)}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7p
…
0{color:red;margin:591px}.c591>d591{color:red;margin:592px}.c592>d592{color:red;margin:593px}.c593>d593{color:red;margin:594px}.c594>d594{color:red;margin:595px}@layer x{a{b:c}}d{e:f}@layer x{g{h:i}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
length 19936, sha256 eb3b6f9f75c91a56
.p{)}}.c0>d0{color:red;margin:1px}.c1>d1{color:red;margin:2px}.c2>d2{color:red;margin:3px}.c3>d3{color:red;margin:4px}.c4>d4{color:red;margin:5px}.c5>d5{color:red;margin:6px}.c6>d6{color:red;margin:7p
…
x}.c590>d590{color:red;margin:591px}.c591>d591{color:red;margin:592px}.c592>d592{color:red;margin:593px}.c593>d593{color:red;margin:594px}.c594>d594{color:red;margin:595px}@layer x{a{b:c}g{h:i}}d{e:f}
```
