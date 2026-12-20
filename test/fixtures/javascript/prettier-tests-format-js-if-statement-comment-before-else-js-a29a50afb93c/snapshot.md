## tokenizes: tokens

```
if[0,2] ([3,4] name[4,8] )[8,9] {[10,11] name[14,19] ;[19,20] }[21,22] comment[23,36|25,34|23,25]/* else[37,41] if[42,44] ([45,46] name[46,50] )[50,51] {[52,53] name[56,61] ;[61,62] }[63,64] comment[65,75|67,75|65,67]// else[76,80] {[81,82] name[85,90] ;[90,91] }[92,93] if[95,97] ([98,99] name[99,103] )[103,104] name[105,110] ;[110,111] comment[112,122|114,122|112,114]// else[123,127] name[128,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: IfStatement[0,93]
    test: Identifier[4,8] name="cond"
    consequent: BlockStatement[10,22]
      body: ExpressionStatement[14,20]
        expression: Identifier[14,19] name="stuff"
    alternate: IfStatement[42,93]
      test: Identifier[46,50] name="cond"
      consequent: BlockStatement[52,64]
        body: ExpressionStatement[56,62]
          expression: Identifier[56,61] name="stuff"
      alternate: BlockStatement[81,93]
        body: ExpressionStatement[85,91]
          expression: Identifier[85,90] name="stuff"
  body[1]: IfStatement[95,134]
    test: Identifier[99,103] name="cond"
    consequent: ExpressionStatement[105,111]
      expression: Identifier[105,110] name="stuff"
    alternate: ExpressionStatement[128,134]
      expression: Identifier[128,133] name="stuff"
```

## prints {"mode":"beautify"}: code

```
if (cond) {
  stuff;
} else if (cond) {
  stuff;
} else {
  stuff;
}

if (cond) stuff; else stuff;
```

## prints {"mode":"minify"}: code

```
if(cond){stuff}else if(cond){stuff}else{stuff}if(cond)stuff;else stuff;
```

## prints {"mode":"copy"}: code

```
if (cond) {
  stuff;
} /* comment */ else if (cond) {
  stuff;
}
// comment
else {
  stuff;
}

if (cond) stuff;
// comment
else stuff;

```
