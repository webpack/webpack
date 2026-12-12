## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] const[16,21] name[22,23] =[24,25] function[26,34] ([35,36] )[36,37] {[38,39] return[40,46] name[47,48] }[49,50] ;[50,51] try[52,55] {[56,57] throw[58,63] num[64,65] }[66,67] catch[68,73] ([74,75] name[75,76] )[76,77] {[78,79] return[80,86] name[87,88] ([88,89] )[89,90] +/-[91,92] name[93,94] }[95,96] }[97,98] name[99,105] =[106,107] name[108,109] ([109,110] num[110,111] )[111,112] ;[112,113] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: FunctionDeclaration[0,98]
    id: Identifier[9,10] name="k"
    params: Identifier[11,12] name="e"
    body: BlockStatement[14,98]
      body[0]: VariableDeclaration[16,51] kind="const"
        declarations: VariableDeclarator[22,50]
          id: Identifier[22,23] name="f"
          init: FunctionExpression[26,50]
            body: BlockStatement[38,50]
              body: ReturnStatement[40,48]
                argument: Identifier[47,48] name="e"
      body[1]: TryStatement[52,96]
        block: BlockStatement[56,67]
          body: ThrowStatement[58,65]
            argument: Literal[64,65] value=2 raw="2"
        handler: CatchClause[68,96]
          param: Identifier[75,76] name="e"
          body: BlockStatement[78,96]
            body: ReturnStatement[80,94]
              argument: BinaryExpression[87,94] operator="+"
                left: CallExpression[87,90]
                  callee: Identifier[87,88] name="f"
                right: Identifier[93,94] name="e"
  body[1]: ExpressionStatement[99,113]
    expression: AssignmentExpression[99,112] operator="="
      left: Identifier[99,105] name="result"
      right: CallExpression[108,112]
        callee: Identifier[108,109] name="k"
        arguments: Literal[110,111] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function k(e) {
  const f =
    function() {
      return e;
    };
  try {
    throw 2;
  } catch (e) {
    return f() + e;
  }
}
result = k(1);
```

## prints {"mode":"minify"}: code

```
function k(e){const f=function(){return e};try{throw 2}catch(e){return f()+e}}result=k(1);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function k(t){let e=function(){return t};try{throw 2}catch(t){return e()+t}}result=k(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function k(e){let f=function(){return e};try{throw 2}catch(e){return f()+e}}result=k(1);
```

## prints {"mode":"copy"}: code

```
function k(e) { const f = function () { return e }; try { throw 2 } catch (e) { return f() + e } } result = k(1);
```
