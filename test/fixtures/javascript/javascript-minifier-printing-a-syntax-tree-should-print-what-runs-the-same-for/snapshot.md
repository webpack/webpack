## tokenizes: tokens

```
string[0,10|1,9]="aaaaaaaa" ;[10,11] var[11,14] name[15,16] =[16,17] num[17,18] ,[18,19] name[19,20] =[20,21] string[21,27|22,26]="FAIL" ;[27,28] try[28,31] {[31,32] throw[32,37] num[38,39] }[39,40] catch[40,45] ([45,46] name[46,47] )[47,48] {[48,49] try[49,52] {[52,53] throw[53,58] num[59,60] }[60,61] catch[61,66] ([66,67] name[67,68] )[68,69] {[69,70] if[70,72] ([72,73] name[73,74] )[74,75] name[75,76] =[76,77] string[77,83|78,82]="PASS" }[83,84] }[84,85] name[85,92] .[92,93] name[93,96] ([96,97] name[97,98] )[98,99] ;[99,100] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body[0]: ExpressionStatement[0,11] directive="aaaaaaaa"
    expression: Literal[0,10] value="aaaaaaaa" raw="\"aaaaaaaa\""
  body[1]: VariableDeclaration[11,28] kind="var"
    declarations[0]: VariableDeclarator[15,18]
      id: Identifier[15,16] name="a"
      init: Literal[17,18] value=1 raw="1"
    declarations[1]: VariableDeclarator[19,27]
      id: Identifier[19,20] name="b"
      init: Literal[21,27] value="FAIL" raw="\"FAIL\""
  body[2]: TryStatement[28,85]
    block: BlockStatement[31,40]
      body: ThrowStatement[32,39]
        argument: Literal[38,39] value=1 raw="1"
    handler: CatchClause[40,85]
      param: Identifier[46,47] name="c"
      body: BlockStatement[48,85]
        body: TryStatement[49,84]
          block: BlockStatement[52,61]
            body: ThrowStatement[53,60]
              argument: Literal[59,60] value=0 raw="0"
          handler: CatchClause[61,84]
            param: Identifier[67,68] name="a"
            body: BlockStatement[69,84]
              body: IfStatement[70,83]
                test: Identifier[73,74] name="c"
                consequent: ExpressionStatement[75,83]
                  expression: AssignmentExpression[75,83] operator="="
                    left: Identifier[75,76] name="b"
                    right: Literal[77,83] value="PASS" raw="\"PASS\""
  body[3]: ExpressionStatement[85,100]
    expression: CallExpression[85,99]
      callee: MemberExpression[85,96]
        object: Identifier[85,92] name="console"
        property: Identifier[93,96] name="log"
      arguments: Identifier[97,98] name="b"
```

## prints {"mode":"beautify"}: code

```
"aaaaaaaa";
var a = 1, b = "FAIL";
try {
  throw 1;
} catch (c) {
  try {
    throw 0;
  } catch (a) {
    if (c) b = "PASS";
  }
}
console.log(b);
```

## prints {"mode":"minify"}: code

```
"aaaaaaaa";var a=1,b="FAIL";try{throw 1}catch(c){try{throw 0}catch(a){if(c)b="PASS"}}console.log(b);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"toplevel":true}: code

```
var a="FAIL";try{throw 1}catch(c){try{throw 0}catch(t){if(c)a="PASS"}}console.log(a);
```

## prints {"mode":"minify","compress":{},"mangle":{"keep_fnames":true},"module":false,"toplevel":true}: code

```
var a="FAIL";try{throw 1}catch(c){try{throw 0}catch(t){if(c)a="PASS"}}console.log(a);
```

## prints {"mode":"copy"}: code

```
"aaaaaaaa";var a=1,b="FAIL";try{throw 1}catch(c){try{throw 0}catch(a){if(c)b="PASS"}}console.log(b);
```
