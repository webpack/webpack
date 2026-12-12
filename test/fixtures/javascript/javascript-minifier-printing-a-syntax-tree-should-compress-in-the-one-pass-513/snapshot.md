## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[7,8] comment[8,13|10,11|8,10]/* if[13,15] ([15,16] name[16,17] )[17,18] break[18,23] ;[23,24] name[24,25] ([25,26] )[26,27] }[27,28] class[28,33] name[34,35] {[35,36] comment[36,41|38,39|36,38]/* name[41,47] {[47,48] }[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: ForStatement[0,28]
    body: BlockStatement[7,28]
      body[0]: IfStatement[13,24]
        test: Identifier[16,17] name="x"
        consequent: BreakStatement[18,24]
      body[1]: ExpressionStatement[24,27]
        expression: CallExpression[24,27]
          callee: Identifier[24,25] name="y"
  body[1]: ClassDeclaration[28,50]
    id: Identifier[34,35] name="S"
    body: ClassBody[35,50]
      body: StaticBlock[41,49]
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (x) break;
  y();
}
class S {
  static {}
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(x)break;y()}class S{static{}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"all"}}: code

```
for(;;){/*c*/if(x)break;y()}class S{/*k*/static{}}
```

## prints {"mode":"copy"}: code

```
for(;;){/*c*/if(x)break;y()}class S{/*k*/static{}}
```
