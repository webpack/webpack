## tokenizes: tokens

```
if[0,2] ([3,4] name[4,8] ==/!=/===/!==[9,12] num[13,15] comment[16,25|18,23|16,18]/* )[25,26] {[27,28] }[28,29] if[30,32] ([33,34] name[34,38] ==/!=/===/!==[39,42] num[43,45] comment[46,55|48,53|46,48]/* comment[56,65|58,63|56,58]/* )[65,66] {[67,68] }[68,69] if[71,73] ([74,75] name[75,79] ==/!=/===/!==[80,83] num[84,86] )[86,87] comment[88,97|90,95|88,90]/* {[98,99] }[99,100] if[101,103] ([104,105] name[105,109] ==/!=/===/!==[110,113] num[114,116] )[116,117] {[118,119] comment[120,129|122,127|120,122]/* }[130,131] if[133,135] ([136,137] num[140,141] comment[144,154|146,154|144,146]// )[155,156] {[157,158] name[161,162] ;[162,163] }[164,165] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
  body[0]: IfStatement[0,29]
    test: BinaryExpression[4,15] operator="==="
      left: Identifier[4,8] name="code"
      right: Literal[13,15] value=92 raw="92"
    consequent: BlockStatement[27,29]
  body[1]: IfStatement[30,69]
    test: BinaryExpression[34,45] operator="==="
      left: Identifier[34,38] name="code"
      right: Literal[43,45] value=92 raw="92"
    consequent: BlockStatement[67,69]
  body[2]: IfStatement[71,100]
    test: BinaryExpression[75,86] operator="==="
      left: Identifier[75,79] name="code"
      right: Literal[84,86] value=92 raw="92"
    consequent: BlockStatement[98,100]
  body[3]: IfStatement[101,131]
    test: BinaryExpression[105,116] operator="==="
      left: Identifier[105,109] name="code"
      right: Literal[114,116] value=92 raw="92"
    consequent: BlockStatement[118,131]
  body[4]: IfStatement[133,165]
    test: Literal[140,141] value=1 raw="1"
    consequent: BlockStatement[157,165]
      body: ExpressionStatement[161,163]
        expression: Identifier[161,162] name="a"
```

## prints {"mode":"beautify"}: code

```
if (code === 92) {}
if (code === 92) {}

if (code === 92) {}
if (code === 92) {}

if (1) {
  a;
}
```

## prints {"mode":"minify"}: code

```
if(code===92){}if(code===92){}if(code===92){}if(code===92){}if(1){a}
```

## prints {"mode":"copy"}: code

```
if (code === 92 /* '\' */) {}
if (code === 92 /* '\' */ /* '\' */) {}

if (code === 92) /* '\' */ {}
if (code === 92) { /* '\' */ }

if (
  1
  // Comment
) {
  a;
}

```
