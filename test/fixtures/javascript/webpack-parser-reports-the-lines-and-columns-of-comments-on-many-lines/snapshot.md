## tokenizes: tokens

```
length 146120, sha256 23ca0bc8c97b1f20
name[0,1] ;[1,2] comment[3,7|5,7|3,5]// name[8,9] ;[9,10] comment[11,15|13,15|11,13]// name[16,17] ;[17,18] comment[19,23|21,23|19,21]// name[24,25] ;[25,26] comment[27,31|29,31|27,29]// name[32,33] ;
…
983|15981,15983|15979,15981]// name[15984,15985] ;[15985,15986] comment[15987,15991|15989,15991|15987,15989]// name[15992,15993] ;[15993,15994] comment[15995,15999|15997,15999|15995,15997]// end=16000
```

## parses: tree

```
length 185367, sha256 223f93d63a74acba
Program[0,16000] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[8,10]
    expression: Identifier[8,9] name="a"
  body[2
…
name="a"
  body[1998]: ExpressionStatement[15984,15986]
    expression: Identifier[15984,15985] name="a"
  body[1999]: ExpressionStatement[15992,15994]
    expression: Identifier[15992,15993] name="a"
```

## prints {"mode":"beautify"}: code

```
length 5999, sha256 f1fe21975b1810f3
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
…
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
a;
```

## prints {"mode":"minify"}: code

```
length 4000, sha256 8c58bd96200034bb
a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;
…
a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;a;
```

## prints {"mode":"copy"}: code

```
length 16000, sha256 f0eecdaaf73fc19c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c

…
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c
a; // c

```
