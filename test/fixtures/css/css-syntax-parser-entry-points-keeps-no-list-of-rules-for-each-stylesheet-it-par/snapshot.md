## tokenizes: tokens

```
length 4367795, sha256 20fe732d38062dce
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] ident[10,11] right-curly-bracket[11,12] ident[12,
…
] right-curly-bracket[179993,179994] ident[179994,179995] left-curly-bracket[179995,179996] ident[179996,179997] colon[179997,179998] ident[179998,179999] right-curly-bracket[179999,180000] end=180000
```

## parses: tree

```
length 7199665, sha256 fdd4c9a7caced703
Stylesheet[0,180000]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  ru
…
ck[179995,180000]
    prelude: Ident[179994,179995] value="a"
    declarations: Declaration[179996,179999] name="b" name[179996,179997] value[179998,179999]
      value: Ident[179998,179999] value="c"
```

## prints {"mode":"beautify"}: code

```
length 390000, sha256 4463c4567ff3dfbe
a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
 
…
 c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}a {
  b: c;
}
```

## prints {"mode":"minify"}: code

```
a{b:c}
```

## prints {"mode":"copy"}: code

```
length 180000, sha256 c0f9597f3b714ddb
a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{
…
c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}
```
