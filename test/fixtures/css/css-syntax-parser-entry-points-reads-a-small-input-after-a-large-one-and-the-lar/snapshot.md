## tokenizes: tokens

```
length 5897795, sha256 5af82f6da36a14ff
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] ident[10,11] right-curly-bracket[11,12] ident[12,
…
] right-curly-bracket[239993,239994] ident[239994,239998] left-curly-bracket[239998,239999] ident[239999,240000] colon[240000,240001] ident[240001,240002] right-curly-bracket[240002,240003] end=240003
```

## parses: tree

```
length 9689668, sha256 7d137dbc75b9b56d
Stylesheet[0,240003]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  ru
…
239998,240003]
    prelude: Ident[239994,239998] value="last"
    declarations: Declaration[239999,240002] name="b" name[239999,240000] value[240001,240002]
      value: Ident[240001,240002] value="c"
```

## prints {"mode":"beautify"}: code

```
length 520003, sha256 8622fe89c2597d53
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
}last {
  b: c;
}
```

## prints {"mode":"minify"}: code

```
a,last{b:c}
```

## prints {"mode":"copy"}: code

```
length 240003, sha256 66509f1ce9f4698a
a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{
…
{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}a{b:c}last{b:c}
```
