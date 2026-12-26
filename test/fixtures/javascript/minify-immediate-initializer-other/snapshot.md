## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] var[15,18] name[19,25] ;[25,26] ([27,28] function[28,36] ([37,38] )[38,39] {[40,41] name[43,48] =[49,50] function[51,59] ([60,61] )[61,62] {[63,64] }[64,65] ;[65,66] name[68,75] .[75,76] name[76,79] ([79,80] typeof[80,86] name[87,92] ,[92,93] typeof[94,100] name[101,107] )[107,108] ;[108,109] }[110,111] )[111,112] ([112,113] )[113,114] ;[114,115] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="first"
      init: Literal[12,13] value=1 raw="1"
  body[1]: VariableDeclaration[15,26] kind="var"
    declarations: VariableDeclarator[19,25]
      id: Identifier[19,25] name="second"
  body[2]: ExpressionStatement[27,115]
    expression: CallExpression[27,114]
      callee: FunctionExpression[28,111]
        body: BlockStatement[40,111]
          body[0]: ExpressionStatement[43,66]
            expression: AssignmentExpression[43,65] operator="="
              left: Identifier[43,48] name="first"
              right: FunctionExpression[51,65]
                body: BlockStatement[63,65]
          body[1]: ExpressionStatement[68,109]
            expression: CallExpression[68,108]
              callee: MemberExpression[68,79]
                object: Identifier[68,75] name="console"
                property: Identifier[76,79] name="log"
              arguments[0]: UnaryExpression[80,92] prefix operator="typeof"
                argument: Identifier[87,92] name="first"
              arguments[1]: UnaryExpression[94,107] prefix operator="typeof"
                argument: Identifier[101,107] name="second"
```

## prints {"mode":"beautify"}: code

```
let first = 1;
var second;
(
  function () {
    first = function () {};
    console.log(typeof first, typeof second);
  }
)();
```

## prints {"mode":"minify"}: code

```
let first=1;var second;(function(){first=function(){};console.log(typeof first,typeof second)})();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
let first=1;var second;first=function(){},console.log(typeof first,typeof second);
```

## prints {"mode":"copy"}: code

```
let first = 1;
var second;
(function () {
	first = function () {};
	console.log(typeof first, typeof second);
})();

```
