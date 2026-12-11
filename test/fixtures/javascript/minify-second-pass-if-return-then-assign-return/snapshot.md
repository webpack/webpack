## tokenizes: tokens

```
var[0,3] name[4,9] ,[9,10] name[11,27] ;[27,28] export[29,35] function[36,44] name[45,57] ([57,58] )[58,59] {[60,61] if[63,65] ([66,67] name[67,83] )[83,84] return[85,91] name[92,97] ;[97,98] name[100,116] =[117,118] num[119,120] ;[120,121] name[123,128] =[129,130] {[131,132] name[133,137] :[137,138] num[139,141] }[142,143] ;[143,144] return[146,152] name[153,158] ;[158,159] }[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,9] name="state"
    declarations[1]: VariableDeclarator[11,27]
      id: Identifier[11,27] name="hasRequiredState"
  body[1]: ExportNamedDeclaration[29,161]
    declaration: FunctionDeclaration[36,161]
      id: Identifier[45,57] name="requireState"
      body: BlockStatement[60,161]
        body[0]: IfStatement[63,98]
          test: Identifier[67,83] name="hasRequiredState"
          consequent: ReturnStatement[85,98]
            argument: Identifier[92,97] name="state"
        body[1]: ExpressionStatement[100,121]
          expression: AssignmentExpression[100,120] operator="="
            left: Identifier[100,116] name="hasRequiredState"
            right: Literal[119,120] value=1 raw="1"
        body[2]: ExpressionStatement[123,144]
          expression: AssignmentExpression[123,143] operator="="
            left: Identifier[123,128] name="state"
            right: ObjectExpression[131,143]
              properties: Property[133,141] kind="init"
                key: Identifier[133,137] name="mark"
                value: Literal[139,141] value=16 raw="16"
        body[3]: ReturnStatement[146,159]
          argument: Identifier[153,158] name="state"
```

## prints {"mode":"beautify"}: code

```
var state, hasRequiredState;
export function requireState() {
  if (hasRequiredState) return state;
  hasRequiredState = 1;
  state = { mark: 16 };
  return state;
}
```

## prints {"mode":"minify"}: code

```
var state,hasRequiredState;export function requireState(){if(hasRequiredState)return state;hasRequiredState=1;state={mark:16};return state}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
var state,hasRequiredState;export function requireState(){return hasRequiredState?state:(hasRequiredState=1,state={mark:16})}
```

## prints {"mode":"copy"}: code

```
var state, hasRequiredState;
export function requireState() {
	if (hasRequiredState) return state;
	hasRequiredState = 1;
	state = { mark: 16 };
	return state;
}

```
