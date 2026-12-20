## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,14] )[14,15] {[16,17] var[19,22] name[23,24] =[25,26] +/-[27,28] string[28,33|29,32]="foo" ,[33,34] name[37,38] =[39,40] name[41,42] /[43,44] +/-[45,46] string[46,51|47,50]="foo" ;[51,52] name[54,61] .[61,62] name[62,65] ([65,66] name[66,67] ,[67,68] name[69,70] ,[70,71] ([72,73] +/-[73,74] string[74,79|75,78]="foo" )[79,80] .[80,81] name[81,88] ([88,89] )[89,90] ,[90,91] name[92,95] )[95,96] ;[96,97] }[98,99] var[100,103] name[104,105] =[106,107] num[108,109] ;[109,110] name[111,112] ([112,113] num[113,114] )[114,115] ;[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,10] name="f"
    params: Identifier[11,14] name="NaN"
    body: BlockStatement[16,99]
      body[0]: VariableDeclaration[19,52] kind="var"
        declarations[0]: VariableDeclarator[23,33]
          id: Identifier[23,24] name="a"
          init: UnaryExpression[27,33] prefix operator="+"
            argument: Literal[28,33] value="foo" raw="\"foo\""
        declarations[1]: VariableDeclarator[37,51]
          id: Identifier[37,38] name="b"
          init: BinaryExpression[41,51] operator="/"
            left: Identifier[41,42] name="x"
            right: UnaryExpression[45,51] prefix operator="+"
              argument: Literal[46,51] value="foo" raw="\"foo\""
      body[1]: ExpressionStatement[54,97]
        expression: CallExpression[54,96]
          callee: MemberExpression[54,65]
            object: Identifier[54,61] name="console"
            property: Identifier[62,65] name="log"
          arguments[0]: Identifier[66,67] name="a"
          arguments[1]: Identifier[69,70] name="b"
          arguments[2]: CallExpression[72,90]
            callee: MemberExpression[72,88]
              object: UnaryExpression[73,79] prefix operator="+"
                argument: Literal[74,79] value="foo" raw="\"foo\""
              property: Identifier[81,88] name="toFixed"
          arguments[3]: Identifier[92,95] name="NaN"
  body[1]: VariableDeclaration[100,110] kind="var"
    declarations: VariableDeclarator[104,109]
      id: Identifier[104,105] name="x"
      init: Literal[108,109] value=2 raw="2"
  body[2]: ExpressionStatement[111,116]
    expression: CallExpression[111,115]
      callee: Identifier[111,112] name="f"
      arguments: Literal[113,114] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(NaN) {
  var a = +"foo", b = x / +"foo";
  console.log(a, b, (+"foo").toFixed(), NaN);
}
var x = 2;
f(1);
```

## prints {"mode":"minify"}: code

```
function f(NaN){var a=+"foo",b=x/+"foo";console.log(a,b,(+"foo").toFixed(),NaN)}var x=2;f(1);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function f(NaN){console.log(0/0,x/+`foo`,`NaN`,NaN)}var x=2;f(1);
```

## prints {"mode":"copy"}: code

```
function f(NaN) {
	var a = +"foo",
		b = x / +"foo";
	console.log(a, b, (+"foo").toFixed(), NaN);
}
var x = 2;
f(1);

```
