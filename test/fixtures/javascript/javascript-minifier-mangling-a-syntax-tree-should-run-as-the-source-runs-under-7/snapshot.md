## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] ([19,20] )[20,21] {[22,23] function[24,32] name[33,34] ([34,35] )[35,36] {[37,38] name[39,42] name[43,44] =[45,46] num[47,48] ;[48,49] const[50,55] name[56,57] =[58,59] ([60,61] )[61,62] =>[63,65] name[66,67] ;[67,68] try[69,72] {[73,74] throw[75,80] num[81,82] }[83,84] catch[85,90] ([91,92] name[92,93] )[93,94] {[95,96] return[97,103] name[104,105] ([105,106] )[106,107] }[108,109] }[110,111] return[112,118] name[119,120] ([120,121] )[121,122] }[123,124] )[124,125] ([125,126] )[126,127] ;[127,128] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body: ExpressionStatement[0,128]
    expression: AssignmentExpression[0,127] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,127]
        callee: FunctionExpression[10,124]
          body: BlockStatement[22,124]
            body[0]: FunctionDeclaration[24,111]
              id: Identifier[33,34] name="k"
              body: BlockStatement[37,111]
                body[0]: VariableDeclaration[39,49] kind="let"
                  declarations: VariableDeclarator[43,48]
                    id: Identifier[43,44] name="e"
                    init: Literal[47,48] value=1 raw="1"
                body[1]: VariableDeclaration[50,68] kind="const"
                  declarations: VariableDeclarator[56,67]
                    id: Identifier[56,57] name="g"
                    init: ArrowFunctionExpression[60,67] expression
                      body: Identifier[66,67] name="e"
                body[2]: TryStatement[69,109]
                  block: BlockStatement[73,84]
                    body: ThrowStatement[75,82]
                      argument: Literal[81,82] value=2 raw="2"
                  handler: CatchClause[85,109]
                    param: Identifier[92,93] name="e"
                    body: BlockStatement[95,109]
                      body: ReturnStatement[97,107]
                        argument: CallExpression[104,107]
                          callee: Identifier[104,105] name="g"
            body[1]: ReturnStatement[112,122]
              argument: CallExpression[119,122]
                callee: Identifier[119,120] name="k"
```

## prints {"mode":"beautify"}: code

```
result =
  function () {
    function k() {
      let e = 1;
      const g = () => e;
      try {
        throw 2;
      } catch (e) {
        return g();
      }
    }
    return k();
  }();
```

## prints {"mode":"minify"}: code

```
result=function(){function k(){let e=1;const g=()=>e;try{throw 2}catch(e){return g()}}return k()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
result=function(){function t(){let t=1,e=()=>t;try{throw 2}catch(t){return e()}}return t()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
result=function(){function t(){let t=1,e=()=>t;try{throw 2}catch(t){return e()}}return t()}();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
result=function(){function t(){let t=1,e=()=>t;try{throw 2}catch(t){return e()}}return t()}();
```

## prints {"mode":"copy"}: code

```
result = (function () { function k() { let e = 1; const g = () => e; try { throw 2 } catch (e) { return g() } } return k() })();
```
