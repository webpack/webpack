## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] ([19,20] )[20,21] {[22,23] var[24,27] name[28,29] =[30,31] num[32,33] ;[33,34] function[35,43] name[44,45] ([45,46] )[46,47] {[48,49] var[50,53] name[54,55] =[56,57] num[58,59] ,[59,60] name[61,62] =[63,64] num[65,66] ;[66,67] try[68,71] {[72,73] null[74,78] .[78,79] name[79,80] }[81,82] catch[83,88] ([89,90] name[90,93] )[93,94] {[95,96] return[97,103] typeof[104,110] name[111,114] +/-[115,116] name[117,118] +/-[119,120] name[121,122] +/-[123,124] name[125,126] }[127,128] }[129,130] return[131,137] name[138,139] ([139,140] )[140,141] }[142,143] )[143,144] ([144,145] )[145,146] ;[146,147] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body: ExpressionStatement[0,147]
    expression: AssignmentExpression[0,146] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,146]
        callee: FunctionExpression[10,143]
          body: BlockStatement[22,143]
            body[0]: VariableDeclaration[24,34] kind="var"
              declarations: VariableDeclarator[28,33]
                id: Identifier[28,29] name="n"
                init: Literal[32,33] value=4 raw="4"
            body[1]: FunctionDeclaration[35,130]
              id: Identifier[44,45] name="h"
              body: BlockStatement[48,130]
                body[0]: VariableDeclaration[50,67] kind="var"
                  declarations[0]: VariableDeclarator[54,59]
                    id: Identifier[54,55] name="a"
                    init: Literal[58,59] value=1 raw="1"
                  declarations[1]: VariableDeclarator[61,66]
                    id: Identifier[61,62] name="b"
                    init: Literal[65,66] value=2 raw="2"
                body[1]: TryStatement[68,128]
                  block: BlockStatement[72,82]
                    body: ExpressionStatement[74,80]
                      expression: MemberExpression[74,80]
                        object: Literal[74,78] raw="null"
                        property: Identifier[79,80] name="x"
                  handler: CatchClause[83,128]
                    param: Identifier[90,93] name="err"
                    body: BlockStatement[95,128]
                      body: ReturnStatement[97,126]
                        argument: BinaryExpression[104,126] operator="+"
                          left: BinaryExpression[104,122] operator="+"
                            left: BinaryExpression[104,118] operator="+"
                              left: UnaryExpression[104,114] prefix operator="typeof"
                                argument: Identifier[111,114] name="err"
                              right: Identifier[117,118] name="a"
                            right: Identifier[121,122] name="b"
                          right: Identifier[125,126] name="n"
            body[2]: ReturnStatement[131,141]
              argument: CallExpression[138,141]
                callee: Identifier[138,139] name="h"
```

## prints {"mode":"beautify"}: code

```
result =
  function () {
    var n = 4;
    function h() {
      var a = 1, b = 2;
      try {
        null.x;
      } catch (err) {
        return typeof err + a + b + n;
      }
    }
    return h();
  }();
```

## prints {"mode":"minify"}: code

```
result=function(){var n=4;function h(){var a=1,b=2;try{null.x}catch(err){return typeof err+a+b+n}}return h()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
result=function(){function r(){try{null.x}catch(r){return typeof r+1+2+4}}return r()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
result=function(){function r(){try{null.x}catch(r){return typeof r+1+2+4}}return r()}();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
result=function(){function r(){try{null.x}catch(r){return typeof r+1+2+4}}return r()}();
```

## prints {"mode":"copy"}: code

```
result = (function () { var n = 4; function h() { var a = 1, b = 2; try { null.x } catch (err) { return typeof err + a + b + n } } return h() })();
```
