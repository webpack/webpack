## tokenizes: tokens

```
comment[0,64|2,64|0,2]// function[65,73] name[74,83] ([83,84] )[84,85] {[86,87] var[89,92] name[93,94] =[95,96] {[97,98] }[98,99] ;[99,100] name[102,103] .[103,104] name[104,113] =[114,115] {[116,117] name[120,123] name[124,125] ([125,126] )[126,127] {[128,129] name[133,140] .[140,141] name[141,144] ([144,145] string[145,163|146,162]="prototype getter" )[163,164] ;[164,165] }[168,169] }[171,172] ;[172,173] name[175,176] .[176,177] name[177,178] ;[178,179] return[181,187] name[188,189] ;[189,190] }[191,192] name[193,202] ([202,203] )[203,204] ;[204,205] end=206
```

## parses: tree

```
Program[0,206] sourceType="module"
  body[0]: FunctionDeclaration[65,192]
    id: Identifier[74,83] name="prototype"
    body: BlockStatement[86,192]
      body[0]: VariableDeclaration[89,100] kind="var"
        declarations: VariableDeclarator[93,99]
          id: Identifier[93,94] name="o"
          init: ObjectExpression[97,99]
      body[1]: ExpressionStatement[102,173]
        expression: AssignmentExpression[102,172] operator="="
          left: MemberExpression[102,113]
            object: Identifier[102,103] name="o"
            property: Identifier[104,113] name="__proto__"
          right: ObjectExpression[116,172]
            properties: Property[120,169] kind="get"
              key: Identifier[124,125] name="b"
              value: FunctionExpression[125,169]
                body: BlockStatement[128,169]
                  body: ExpressionStatement[133,165]
                    expression: CallExpression[133,164]
                      callee: MemberExpression[133,144]
                        object: Identifier[133,140] name="console"
                        property: Identifier[141,144] name="log"
                      arguments: Literal[145,163] value="prototype getter" raw="\"prototype getter\""
      body[2]: ExpressionStatement[175,179]
        expression: MemberExpression[175,178]
          object: Identifier[175,176] name="o"
          property: Identifier[177,178] name="b"
      body[3]: ReturnStatement[181,190]
        argument: Identifier[188,189] name="o"
  body[1]: ExpressionStatement[193,205]
    expression: CallExpression[193,204]
      callee: Identifier[193,202] name="prototype"
```

## prints {"mode":"beautify"}: code

```
function prototype() {
  var o = {};
  o.__proto__ =
    {
      get b() {
        console.log("prototype getter");
      }
    };
  o.b;
  return o;
}
prototype();
```

## prints {"mode":"minify"}: code

```
function prototype(){var o={};o.__proto__={get b(){console.log("prototype getter")}};o.b;return o}prototype();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var o={};o.__proto__={get b(){console.log("prototype getter")}},o.b;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function prototype(){var o={};return o.__proto__={get b(){console.log("prototype getter")}},o.b,o}prototype();
```

## prints {"mode":"copy"}: code

```
// A `__proto__` the program sets may hold a getter a read runs.
function prototype() {
	var o = {};
	o.__proto__ = {
		get b() {
			console.log("prototype getter");
		}
	};
	o.b;
	return o;
}
prototype();

```
