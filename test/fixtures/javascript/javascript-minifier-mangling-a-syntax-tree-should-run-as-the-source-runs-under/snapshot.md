## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] try[30,33] {[34,35] throw[36,41] name[42,43] +/-[44,45] num[46,47] }[48,49] catch[50,55] ([56,57] name[57,58] )[58,59] {[60,61] name[62,65] .[65,66] name[66,70] ([70,71] name[71,72] )[72,73] ;[73,74] var[75,78] name[79,80] =[81,82] function[83,91] ([92,93] )[93,94] {[95,96] return[97,103] name[104,105] }[106,107] }[108,109] return[110,116] name[117,118] ([118,119] )[119,120] }[121,122] var[123,126] name[127,128] =[129,130] num[131,132] ;[132,133] name[134,137] .[137,138] name[138,142] ([142,143] name[143,144] ([144,145] name[145,146] )[146,147] ,[147,148] name[149,150] )[150,151] ;[151,152] name[153,159] =[160,161] name[162,165] .[165,166] name[166,170] ([170,171] )[171,172] ;[172,173] end=173
```

## parses: tree

```
Program[0,173] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="out"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,122]
    id: Identifier[23,24] name="f"
    params: Identifier[25,26] name="a"
    body: BlockStatement[28,122]
      body[0]: TryStatement[30,109]
        block: BlockStatement[34,49]
          body: ThrowStatement[36,47]
            argument: BinaryExpression[42,47] operator="+"
              left: Identifier[42,43] name="a"
              right: Literal[46,47] value=1 raw="1"
        handler: CatchClause[50,109]
          param: Identifier[57,58] name="e"
          body: BlockStatement[60,109]
            body[0]: ExpressionStatement[62,74]
              expression: CallExpression[62,73]
                callee: MemberExpression[62,70]
                  object: Identifier[62,65] name="out"
                  property: Identifier[66,70] name="push"
                arguments: Identifier[71,72] name="e"
            body[1]: VariableDeclaration[75,107] kind="var"
              declarations: VariableDeclarator[79,107]
                id: Identifier[79,80] name="g"
                init: FunctionExpression[83,107]
                  body: BlockStatement[95,107]
                    body: ReturnStatement[97,105]
                      argument: Identifier[104,105] name="e"
      body[1]: ReturnStatement[110,120]
        argument: CallExpression[117,120]
          callee: Identifier[117,118] name="g"
  body[2]: VariableDeclaration[123,133] kind="var"
    declarations: VariableDeclarator[127,132]
      id: Identifier[127,128] name="x"
      init: Literal[131,132] value=5 raw="5"
  body[3]: ExpressionStatement[134,152]
    expression: CallExpression[134,151]
      callee: MemberExpression[134,142]
        object: Identifier[134,137] name="out"
        property: Identifier[138,142] name="push"
      arguments[0]: CallExpression[143,147]
        callee: Identifier[143,144] name="f"
        arguments: Identifier[145,146] name="x"
      arguments[1]: Identifier[149,150] name="x"
  body[4]: ExpressionStatement[153,173]
    expression: AssignmentExpression[153,172] operator="="
      left: Identifier[153,159] name="result"
      right: CallExpression[162,172]
        callee: MemberExpression[162,170]
          object: Identifier[162,165] name="out"
          property: Identifier[166,170] name="join"
```

## prints {"mode":"beautify"}: code

```
var out = [];
function f(a) {
  try {
    throw a + 1;
  } catch (e) {
    out.push(e);
    var g =
      function() {
        return e;
      };
  }
  return g();
}
var x = 5;
out.push(f(x), x);
result = out.join();
```

## prints {"mode":"minify"}: code

```
var out=[];function f(a){try{throw a+1}catch(e){out.push(e);var g=function(){return e}}return g()}var x=5;out.push(f(x),x);result=out.join();
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
var out=[];function f(t){try{throw t+1}catch(r){out.push(r);var u=function(){return r}}return u()}var x=5;out.push(f(x),x),result=out.join();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
var out=[];function f(t){try{throw t+1}catch(r){out.push(r);var u=function(){return r}}return u()}var x=5;out.push(f(x),x),result=out.join();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
var out=[];function f(t){try{throw t+1}catch(r){out.push(r);var u=function(){return r}}return u()}var x=5;out.push(f(x),x),result=out.join();
```

## prints {"mode":"copy"}: code

```
var out = []; function f(a) { try { throw a + 1 } catch (e) { out.push(e); var g = function () { return e } } return g() } var x = 5; out.push(f(x), x); result = out.join();
```
