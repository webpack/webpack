## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] try[13,16] {[16,17] return[17,23] }[23,24] catch[24,29] ([29,30] name[30,31] )[31,32] {[32,33] throw[33,38] num[39,40] }[40,41] finally[41,48] {[48,49] return[49,55] }[55,56] }[56,57] function[57,65] name[66,67] ([67,68] )[68,69] {[69,70] try[70,73] {[73,74] return[74,80] }[80,81] finally[81,88] {[88,89] name[89,90] ([90,91] )[91,92] ;[92,93] return[93,99] }[99,100] }[100,101] function[101,109] name[110,111] ([111,112] )[112,113] {[113,114] try[114,117] {[117,118] return[118,124] }[124,125] catch[125,130] ([130,131] name[131,132] )[132,133] {[133,134] var[134,137] name[138,139] }[139,140] finally[140,147] {[147,148] return[148,154] }[154,155] }[155,156] for[156,159] ([159,160] ;[160,161] ;[161,162] )[162,163] try[163,166] {[166,167] continue[167,175] }[175,176] catch[176,181] ([181,182] name[182,183] )[183,184] {[184,185] name[185,186] ([186,187] )[187,188] }[188,189] finally[189,196] {[196,197] name[197,198] ([198,199] )[199,200] ;[200,201] continue[201,209] }[209,210] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,57]
      body: TryStatement[13,56]
        block: BlockStatement[16,24]
          body: ReturnStatement[17,23]
        handler: CatchClause[24,41]
          param: Identifier[30,31] name="e"
          body: BlockStatement[32,41]
            body: ThrowStatement[33,40]
              argument: Literal[39,40] value=9 raw="9"
        finalizer: BlockStatement[48,56]
          body: ReturnStatement[49,55]
  body[1]: FunctionDeclaration[57,101]
    id: Identifier[66,67] name="g"
    body: BlockStatement[69,101]
      body: TryStatement[70,100]
        block: BlockStatement[73,81]
          body: ReturnStatement[74,80]
        finalizer: BlockStatement[88,100]
          body[0]: ExpressionStatement[89,93]
            expression: CallExpression[89,92]
              callee: Identifier[89,90] name="h"
          body[1]: ReturnStatement[93,99]
  body[2]: FunctionDeclaration[101,156]
    id: Identifier[110,111] name="k"
    body: BlockStatement[113,156]
      body: TryStatement[114,155]
        block: BlockStatement[117,125]
          body: ReturnStatement[118,124]
        handler: CatchClause[125,140]
          param: Identifier[131,132] name="e"
          body: BlockStatement[133,140]
            body: VariableDeclaration[134,139] kind="var"
              declarations: VariableDeclarator[138,139]
                id: Identifier[138,139] name="q"
        finalizer: BlockStatement[147,155]
          body: ReturnStatement[148,154]
  body[3]: ForStatement[156,210]
    body: TryStatement[163,210]
      block: BlockStatement[166,176]
        body: ContinueStatement[167,175]
      handler: CatchClause[176,189]
        param: Identifier[182,183] name="e"
        body: BlockStatement[184,189]
          body: ExpressionStatement[185,188]
            expression: CallExpression[185,188]
              callee: Identifier[185,186] name="h"
      finalizer: BlockStatement[196,210]
        body[0]: ExpressionStatement[197,201]
          expression: CallExpression[197,200]
            callee: Identifier[197,198] name="g"
        body[1]: ContinueStatement[201,209]
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {
    return;
  } catch (e) {
    throw 9;
  } finally {
    return;
  }
}
function g() {
  try {
    return;
  } finally {
    h();
    return;
  }
}
function k() {
  try {
    return;
  } catch (e) {
    var q;
  } finally {
    return;
  }
}
for (;;) try {
  continue;
} catch (e) {
  h();
} finally {
  g();
  continue;
}
```

## prints {"mode":"minify"}: code

```
function f(){try{return}catch(e){throw 9}finally{return}}function g(){try{return}finally{h();return}}function k(){try{return}catch(e){var q}finally{return}}for(;;)try{continue}catch(e){h()}finally{g();continue}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(){}function g(){h()}function k(){try{}catch(e){}finally{return}}for(;;){g()}
```

## prints {"mode":"copy"}: code

```
function f(){try{return}catch(e){throw 9}finally{return}}function g(){try{return}finally{h();return}}function k(){try{return}catch(e){var q}finally{return}}for(;;)try{continue}catch(e){h()}finally{g();continue}
```
