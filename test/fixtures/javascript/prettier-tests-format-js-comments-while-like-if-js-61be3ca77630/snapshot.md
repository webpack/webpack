## tokenizes: tokens

```
if[0,2] ([2,3] true[8,12] comment[17,21|19,21|17,19]// )[24,25] {[26,27] }[27,28] if[30,32] ([32,33] true[33,37] )[37,38] comment[38,42|40,42|38,40]// {[43,44] }[44,45] if[47,49] ([49,50] true[50,54] )[54,55] comment[56,61|58,61|56,58]// {[62,63] }[63,64] if[66,68] ([68,69] true[69,73] )[73,74] {[74,75] }[75,76] comment[76,80|78,80|76,78]// if[82,84] ([84,85] true[85,89] )[89,90] comment[90,95|92,93|90,92]/* {[95,96] }[96,97] if[99,101] ([101,102] true[105,109] comment[110,114|112,114|110,112]// &&[117,119] true[120,124] comment[125,130|127,130|125,127]// )[133,134] {[134,135] }[135,136] if[138,140] ([140,141] true[141,145] )[145,146] {[147,148] }[148,149] comment[150,154|152,154|150,152]// if[156,158] ([158,159] true[159,163] )[163,164] comment[165,172|167,170|165,167]/* ++/--[173,175] name[175,176] ;[176,177] if[179,181] ([181,182] num[182,183] )[183,184] comment[185,189|187,189|185,187]// name[192,195] ([195,196] )[196,197] ;[197,198] if[200,202] ([203,204] num[204,205] )[205,206] {[207,208] comment[208,218|210,218|208,210]// }[219,220] if[222,224] ([225,226] num[226,227] )[227,228] {[229,230] comment[233,243|235,243|233,235]// }[244,245] if[247,249] ([250,251] num[251,252] )[252,253] {[254,255] comment[255,268|257,266|255,257]/* }[268,269] if[271,273] ([274,275] ([275,276] num[276,277] ,[277,278] num[279,280] comment[280,293|282,291|280,282]/* )[293,294] )[294,295] {[296,297] }[297,298] end=299
```

## parses: tree

```
Program[0,299] sourceType="module"
  body[0]: IfStatement[0,28]
    test: Literal[8,12] value=true raw="true"
    consequent: BlockStatement[26,28]
  body[1]: IfStatement[30,45]
    test: Literal[33,37] value=true raw="true"
    consequent: BlockStatement[43,45]
  body[2]: IfStatement[47,64]
    test: Literal[50,54] value=true raw="true"
    consequent: BlockStatement[62,64]
  body[3]: IfStatement[66,76]
    test: Literal[69,73] value=true raw="true"
    consequent: BlockStatement[74,76]
  body[4]: IfStatement[82,97]
    test: Literal[85,89] value=true raw="true"
    consequent: BlockStatement[95,97]
  body[5]: IfStatement[99,136]
    test: LogicalExpression[105,124] operator="&&"
      left: Literal[105,109] value=true raw="true"
      right: Literal[120,124] value=true raw="true"
    consequent: BlockStatement[134,136]
  body[6]: IfStatement[138,149]
    test: Literal[141,145] value=true raw="true"
    consequent: BlockStatement[147,149]
  body[7]: IfStatement[156,177]
    test: Literal[159,163] value=true raw="true"
    consequent: ExpressionStatement[173,177]
      expression: UpdateExpression[173,176] prefix operator="++"
        argument: Identifier[175,176] name="x"
  body[8]: IfStatement[179,198]
    test: Literal[182,183] value=1 raw="1"
    consequent: ExpressionStatement[192,198]
      expression: CallExpression[192,197]
        callee: Identifier[192,195] name="foo"
  body[9]: IfStatement[200,220]
    test: Literal[204,205] value=0 raw="0"
    consequent: BlockStatement[207,220]
  body[10]: IfStatement[222,245]
    test: Literal[226,227] value=0 raw="0"
    consequent: BlockStatement[229,245]
  body[11]: IfStatement[247,269]
    test: Literal[251,252] value=0 raw="0"
    consequent: BlockStatement[254,269]
  body[12]: IfStatement[271,298]
    test: SequenceExpression[276,280]
      expressions[0]: Literal[276,277] value=0 raw="0"
      expressions[1]: Literal[279,280] value=0 raw="0"
    consequent: BlockStatement[296,298]
```

## prints {"mode":"beautify"}: code

```
if (true) {}

if (true) {}

if (true) {}

if (true) {}
if (true) {}

if (true && true) {}

if (true) {}
if (true) ++x;

if (1) foo();

if (0) {}

if (0) {}

if (0) {}

if (0, 0) {}
```

## prints {"mode":"minify"}: code

```
if(true){}if(true){}if(true){}if(true){}if(true){}if(true&&true){}if(true){}if(true)++x;if(1)foo();if(0){}if(0){}if(0){}if(0,0){}
```

## prints {"mode":"copy"}: code

```
if(
    true
    // 1
  ) {}

if(true)// 2
{}

if(true)
// 22
{}

if(true){}// 3

if(true)/*4*/{}

if(
  true // 5
  && true // 52
  ){}

if(true) {} // 6

if(true) /* 7 */ ++x;

if(1) // 8
  foo();

if (0) {// comment
}

if (0) {
  // comment
}

if (0) {/* comment */}

if ((0, 0/* comment */)) {}

```
