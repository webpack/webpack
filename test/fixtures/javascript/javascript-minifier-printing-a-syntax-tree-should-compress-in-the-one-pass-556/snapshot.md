## tokenizes: tokens

```
try[0,3] {[3,4] name[4,5] ([5,6] )[6,7] }[7,8] catch[8,13] ([13,14] name[14,15] )[15,16] {[16,17] name[17,18] ([18,19] )[19,20] }[20,21] finally[21,28] {[28,29] }[29,30] try[30,33] {[33,34] name[34,35] ([35,36] )[36,37] }[37,38] catch[38,43] ([43,44] name[44,45] )[45,46] {[46,47] }[47,48] finally[48,55] {[55,56] comment[56,61|58,59|56,58]/* }[61,62] name[62,63] ([63,64] )[64,65] ;[65,66] try[66,69] {[69,70] name[70,71] ([71,72] )[72,73] ;[73,74] name[74,75] ([75,76] )[76,77] }[77,78] finally[78,85] {[85,86] }[86,87] if[87,89] ([89,90] name[90,91] )[91,92] try[92,95] {[95,96] name[96,97] ([97,98] )[98,99] }[99,100] finally[100,107] {[107,108] }[108,109] else[109,113] name[114,115] ([115,116] )[116,117] ;[117,118] function[118,126] name[127,128] ([128,129] )[129,130] {[130,131] try[131,134] {[134,135] return[135,141] name[142,143] ([143,144] )[144,145] }[145,146] finally[146,153] {[153,154] }[154,155] }[155,156] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: TryStatement[0,30]
    block: BlockStatement[3,8]
      body: ExpressionStatement[4,7]
        expression: CallExpression[4,7]
          callee: Identifier[4,5] name="f"
    handler: CatchClause[8,21]
      param: Identifier[14,15] name="e"
      body: BlockStatement[16,21]
        body: ExpressionStatement[17,20]
          expression: CallExpression[17,20]
            callee: Identifier[17,18] name="g"
    finalizer: BlockStatement[28,30]
  body[1]: TryStatement[30,62]
    block: BlockStatement[33,38]
      body: ExpressionStatement[34,37]
        expression: CallExpression[34,37]
          callee: Identifier[34,35] name="f"
    handler: CatchClause[38,48]
      param: Identifier[44,45] name="e"
      body: BlockStatement[46,48]
    finalizer: BlockStatement[55,62]
  body[2]: ExpressionStatement[62,66]
    expression: CallExpression[62,65]
      callee: Identifier[62,63] name="a"
  body[3]: TryStatement[66,87]
    block: BlockStatement[69,78]
      body[0]: ExpressionStatement[70,74]
        expression: CallExpression[70,73]
          callee: Identifier[70,71] name="f"
      body[1]: ExpressionStatement[74,77]
        expression: CallExpression[74,77]
          callee: Identifier[74,75] name="b"
    finalizer: BlockStatement[85,87]
  body[4]: IfStatement[87,118]
    test: Identifier[90,91] name="x"
    consequent: TryStatement[92,109]
      block: BlockStatement[95,100]
        body: ExpressionStatement[96,99]
          expression: CallExpression[96,99]
            callee: Identifier[96,97] name="y"
      finalizer: BlockStatement[107,109]
    alternate: ExpressionStatement[114,118]
      expression: CallExpression[114,117]
        callee: Identifier[114,115] name="z"
  body[5]: FunctionDeclaration[118,156]
    id: Identifier[127,128] name="k"
    body: BlockStatement[130,156]
      body: TryStatement[131,155]
        block: BlockStatement[134,146]
          body: ReturnStatement[135,145]
            argument: CallExpression[142,145]
              callee: Identifier[142,143] name="g"
        finalizer: BlockStatement[153,155]
```

## prints {"mode":"beautify"}: code

```
try {
  f();
} catch (e) {
  g();
} finally {}
try {
  f();
} catch (e) {} finally {}
a();
try {
  f();
  b();
} finally {}
if (x) try {
  y();
} finally {} else z();
function k() {
  try {
    return g();
  } finally {}
}
```

## prints {"mode":"minify"}: code

```
try{f()}catch(e){g()}finally{}try{f()}catch(e){}finally{}a();try{f();b()}finally{}if(x)try{y()}finally{}else z();function k(){try{return g()}finally{}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"all"}}: code

```
try{f()}catch(e){g()}try{f()}catch(e){}finally{/*c*/}a();f(),b();if(x){y()}else z();function k(){return g()}
```

## prints {"mode":"copy"}: code

```
try{f()}catch(e){g()}finally{}try{f()}catch(e){}finally{/*c*/}a();try{f();b()}finally{}if(x)try{y()}finally{}else z();function k(){try{return g()}finally{}}
```
