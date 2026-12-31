## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,99|81,99|79,81]// var[100,103] name[104,107] ;[107,108] for[109,112] ([113,114] name[114,117] in[118,120] {[121,122] name[123,124] :[124,125] num[126,127] ,[127,128] name[129,130] :[130,131] num[132,133] }[134,135] )[135,136] {[137,138] ([140,141] function[141,149] ([150,151] name[151,159] )[159,160] {[161,162] name[165,172] .[172,173] name[173,176] ([176,177] name[177,185] ,[185,186] ([187,188] name[188,198] .[198,199] name[199,202] =[203,204] string[205,214|206,213]="changed" )[214,215] ,[215,216] name[217,225] )[225,226] ;[226,227] }[229,230] )[230,231] ([231,232] name[232,235] )[235,236] ;[236,237] }[238,239] end=240
```

## parses: tree

```
Program[0,240] sourceType="module"
  body[0]: VariableDeclaration[100,108] kind="var"
    declarations: VariableDeclarator[104,107]
      id: Identifier[104,107] name="key"
  body[1]: ForInStatement[109,239]
    left: Identifier[114,117] name="key"
    right: ObjectExpression[121,135]
      properties[0]: Property[123,127] kind="init"
        key: Identifier[123,124] name="a"
        value: Literal[126,127] value=1 raw="1"
      properties[1]: Property[129,133] kind="init"
        key: Identifier[129,130] name="b"
        value: Literal[132,133] value=2 raw="2"
    body: BlockStatement[137,239]
      body: ExpressionStatement[140,237]
        expression: CallExpression[140,236]
          callee: FunctionExpression[141,230]
            params: Identifier[151,159] name="captured"
            body: BlockStatement[161,230]
              body: ExpressionStatement[165,227]
                expression: CallExpression[165,226]
                  callee: MemberExpression[165,176]
                    object: Identifier[165,172] name="console"
                    property: Identifier[173,176] name="log"
                  arguments[0]: Identifier[177,185] name="captured"
                  arguments[1]: AssignmentExpression[188,214] operator="="
                    left: MemberExpression[188,202]
                      object: Identifier[188,198] name="globalThis"
                      property: Identifier[199,202] name="key"
                    right: Literal[205,214] value="changed" raw="\"changed\""
                  arguments[2]: Identifier[217,225] name="captured"
          arguments: Identifier[232,235] name="key"
```

## prints {"mode":"beautify"}: code

```
var key;
for (key in { a: 1, b: 2 }) {
  (
    function (captured) {
      console.log(captured, globalThis.key = "changed", captured);
    }
  )(key);
}
```

## prints {"mode":"minify"}: code

```
var key;for(key in{a:1,b:2}){(function(captured){console.log(captured,globalThis.key="changed",captured)})(key)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(var key in{a:1,b:2})!function(captured){console.log(captured,globalThis.key="changed",captured)}(key);
```

## prints {"mode":"minify","ecma":2020,"compress":{"passes":2},"mangle":true}: code

```
for(var key in{a:1,b:2})!function(e){console.log(e,globalThis.key=`changed`,e)}(key);
```

## prints {"mode":"copy"}: code

```
// A script global passed for a parameter may be set through the global object
// as the body runs.
var key;
for (key in { a: 1, b: 2 }) {
	(function (captured) {
		console.log(captured, (globalThis.key = "changed"), captured);
	})(key);
}

```
