## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] try[13,16] {[16,17] }[17,18] finally[18,25] {[25,26] name[26,29] name[30,31] =[31,32] name[32,35] ([35,36] )[36,37] }[37,38] for[38,41] ([41,42] ;[42,43] ;[43,44] )[44,45] {[45,46] const[46,51] name[52,53] =[53,54] name[54,55] }[55,56] }[56,57] function[57,65] name[66,67] ([67,68] )[68,69] {[69,70] if[70,72] ([72,73] name[73,74] )[74,75] {[75,76] name[76,79] name[80,81] =[81,82] name[82,83] ([83,84] )[84,85] }[85,86] else[86,90] name[91,92] ([92,93] )[93,94] ;[94,95] while[95,100] ([100,101] name[101,102] )[102,103] {[103,104] name[104,107] name[108,109] =[109,110] name[110,111] ([111,112] )[112,113] ;[113,114] if[114,116] ([116,117] num[117,118] )[118,119] continue[119,127] ;[127,128] name[128,129] ([129,130] )[130,131] }[131,132] }[132,133] function[133,141] name[142,143] ([143,144] )[144,145] {[145,146] if[146,148] ([148,149] name[149,150] )[150,151] {[151,152] name[152,155] name[156,157] =[157,158] num[158,159] ,[159,160] name[160,161] =[161,162] name[162,163] ([163,164] )[164,165] }[165,166] else[166,170] name[171,172] ([172,173] )[173,174] ;[174,175] if[175,177] ([177,178] name[178,179] )[179,180] {[180,181] name[181,184] name[185,186] =[186,187] name[187,188] ([188,189] )[189,190] ,[190,191] name[191,192] =[192,193] num[193,194] }[194,195] else[195,199] name[200,201] ([201,202] )[202,203] }[203,204] end=204
```

## parses: tree

```
Program[0,204] sourceType="module"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,57]
      body[0]: TryStatement[13,38]
        block: BlockStatement[16,18]
        finalizer: BlockStatement[25,38]
          body: VariableDeclaration[26,37] kind="let"
            declarations: VariableDeclarator[30,37]
              id: Identifier[30,31] name="x"
              init: CallExpression[32,37]
                callee: Identifier[32,35] name="foo"
      body[1]: ForStatement[38,56]
        body: BlockStatement[45,56]
          body: VariableDeclaration[46,55] kind="const"
            declarations: VariableDeclarator[52,55]
              id: Identifier[52,53] name="x"
              init: Identifier[54,55] name="y"
  body[1]: FunctionDeclaration[57,133]
    id: Identifier[66,67] name="g"
    body: BlockStatement[69,133]
      body[0]: IfStatement[70,95]
        test: Identifier[73,74] name="x"
        consequent: BlockStatement[75,86]
          body: VariableDeclaration[76,85] kind="let"
            declarations: VariableDeclarator[80,85]
              id: Identifier[80,81] name="a"
              init: CallExpression[82,85]
                callee: Identifier[82,83] name="f"
        alternate: ExpressionStatement[91,95]
          expression: CallExpression[91,94]
            callee: Identifier[91,92] name="g"
      body[1]: WhileStatement[95,132]
        test: Identifier[101,102] name="x"
        body: BlockStatement[103,132]
          body[0]: VariableDeclaration[104,114] kind="let"
            declarations: VariableDeclarator[108,113]
              id: Identifier[108,109] name="y"
              init: CallExpression[110,113]
                callee: Identifier[110,111] name="z"
          body[1]: IfStatement[114,128]
            test: Literal[117,118] value=1 raw="1"
            consequent: ContinueStatement[119,128]
          body[2]: ExpressionStatement[128,131]
            expression: CallExpression[128,131]
              callee: Identifier[128,129] name="z"
  body[2]: FunctionDeclaration[133,204]
    id: Identifier[142,143] name="h"
    body: BlockStatement[145,204]
      body[0]: IfStatement[146,175]
        test: Identifier[149,150] name="x"
        consequent: BlockStatement[151,166]
          body: VariableDeclaration[152,165] kind="let"
            declarations[0]: VariableDeclarator[156,159]
              id: Identifier[156,157] name="a"
              init: Literal[158,159] value=1 raw="1"
            declarations[1]: VariableDeclarator[160,165]
              id: Identifier[160,161] name="b"
              init: CallExpression[162,165]
                callee: Identifier[162,163] name="f"
        alternate: ExpressionStatement[171,175]
          expression: CallExpression[171,174]
            callee: Identifier[171,172] name="h"
      body[1]: IfStatement[175,203]
        test: Identifier[178,179] name="x"
        consequent: BlockStatement[180,195]
          body: VariableDeclaration[181,194] kind="let"
            declarations[0]: VariableDeclarator[185,190]
              id: Identifier[185,186] name="a"
              init: CallExpression[187,190]
                callee: Identifier[187,188] name="f"
            declarations[1]: VariableDeclarator[191,194]
              id: Identifier[191,192] name="b"
              init: Literal[193,194] value=1 raw="1"
        alternate: ExpressionStatement[200,203]
          expression: CallExpression[200,203]
            callee: Identifier[200,201] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {} finally {
    let x = foo();
  }
  for (;;) {
    const x = y;
  }
}
function g() {
  if (x) {
    let a = f();
  } else g();
  while (x) {
    let y = z();
    if (1) continue;
    z();
  }
}
function h() {
  if (x) {
    let a = 1, b = f();
  } else h();
  if (x) {
    let a = f(), b = 1;
  } else h();
}
```

## prints {"mode":"minify"}: code

```
function f(){try{}finally{let x=foo()}for(;;){const x=y}}function g(){if(x){let a=f()}else g();while(x){let y=z();if(1)continue;z()}}function h(){if(x){let a=1,b=f()}else h();if(x){let a=f(),b=1}else h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){foo();for(;;)y}function g(){if(x)f();else g();for(;x;)z()}function h(){if(x)f();else h();if(x)f();else h()}
```

## prints {"mode":"copy"}: code

```
function f(){try{}finally{let x=foo()}for(;;){const x=y}}function g(){if(x){let a=f()}else g();while(x){let y=z();if(1)continue;z()}}function h(){if(x){let a=1,b=f()}else h();if(x){let a=f(),b=1}else h()}
```
