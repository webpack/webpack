## tokenizes: tokens

```
if[0,2] ([3,4] name[4,7] )[7,8] for[9,12] ([13,14] name[14,15] =[16,17] num[18,19] ;[19,20] name[21,22] </>/<=/>=[23,24] num[25,26] ;[26,27] name[28,29] ++/--[29,31] )[31,32] name[33,40] .[40,41] name[41,44] ([44,45] name[45,46] )[46,47] ;[47,48] comment[49,55|51,55|49,51]// else[56,60] name[61,64] ([64,65] )[65,66] ;[66,67] if[69,71] ([72,73] name[73,76] )[76,77] do[78,80] {[81,82] name[83,90] .[90,91] name[91,94] ([94,95] name[95,96] )[96,97] }[98,99] while[100,105] ([105,106] name[106,107] ++/--[107,109] )[109,110] comment[111,117|113,117|111,113]// else[118,122] name[123,126] ([126,127] )[127,128] ;[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: IfStatement[0,67]
    test: Identifier[4,7] name="foo"
    consequent: ForStatement[9,48]
      init: AssignmentExpression[14,19] operator="="
        left: Identifier[14,15] name="i"
        right: Literal[18,19] value=2 raw="2"
      test: BinaryExpression[21,26] operator=">"
        left: Identifier[21,22] name="i"
        right: Literal[25,26] value=0 raw="0"
      update: UpdateExpression[28,31] operator="--"
        argument: Identifier[28,29] name="i"
      body: ExpressionStatement[33,48]
        expression: CallExpression[33,47]
          callee: MemberExpression[33,44]
            object: Identifier[33,40] name="console"
            property: Identifier[41,44] name="log"
          arguments: Identifier[45,46] name="i"
    alternate: ExpressionStatement[61,67]
      expression: CallExpression[61,66]
        callee: Identifier[61,64] name="bar"
  body[1]: IfStatement[69,129]
    test: Identifier[73,76] name="foo"
    consequent: DoWhileStatement[78,110]
      body: BlockStatement[81,99]
        body: ExpressionStatement[83,97]
          expression: CallExpression[83,97]
            callee: MemberExpression[83,94]
              object: Identifier[83,90] name="console"
              property: Identifier[91,94] name="log"
            arguments: Identifier[95,96] name="i"
      test: UpdateExpression[106,109] operator="--"
        argument: Identifier[106,107] name="i"
    alternate: ExpressionStatement[123,129]
      expression: CallExpression[123,128]
        callee: Identifier[123,126] name="bar"
```

## prints {"mode":"beautify"}: code

```
if (foo) for (i = 2; i > 0; i--) console.log(i); else bar();

if (foo) do {
  console.log(i);
} while (i--); else bar();
```

## prints {"mode":"minify"}: code

```
if(foo)for(i=2;i>0;i--)console.log(i);else bar();if(foo)do{console.log(i)}while(i--);else bar();
```

## prints {"mode":"copy"}: code

```
if (foo) for (i = 2; i > 0; i--) console.log(i); // foo
else bar();

if (foo) do { console.log(i) } while(i--) // foo
else bar();

```
