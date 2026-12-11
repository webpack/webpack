## tokenizes: tokens

```
function[0,8] name[9,25] ([25,26] name[26,32] )[32,33] {[34,35] const[37,42] {[43,44] [[45,46] string[46,53|47,52]="first" ][53,54] :[54,55] name[56,61] =[62,63] num[64,65] }[66,67] =[68,69] name[70,76] ;[76,77] return[79,85] name[86,91] ;[91,92] }[93,94] name[95,102] .[102,103] name[103,106] ([106,107] name[107,123] ([123,124] {[124,125] }[125,126] )[126,127] )[127,128] ;[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: FunctionDeclaration[0,94]
    id: Identifier[9,25] name="computedDefaults"
    params: Identifier[26,32] name="source"
    body: BlockStatement[34,94]
      body[0]: VariableDeclaration[37,77] kind="const"
        declarations: VariableDeclarator[43,76]
          id: ObjectPattern[43,67]
            properties: Property[45,65] computed kind="init"
              key: Literal[46,53] value="first" raw="\"first\""
              value: AssignmentPattern[56,65]
                left: Identifier[56,61] name="first"
                right: Literal[64,65] value=1 raw="1"
          init: Identifier[70,76] name="source"
      body[1]: ReturnStatement[79,92]
        argument: Identifier[86,91] name="first"
  body[1]: ExpressionStatement[95,129]
    expression: CallExpression[95,128]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="console"
        property: Identifier[103,106] name="log"
      arguments: CallExpression[107,127]
        callee: Identifier[107,123] name="computedDefaults"
        arguments: ObjectExpression[124,126]
```

## prints {"mode":"beautify"}: code

```
function computedDefaults(source) {
  const { ["first"]: first = 1 } = source;
  return first;
}
console.log(computedDefaults({}));
```

## prints {"mode":"minify"}: code

```
function computedDefaults(source){const{["first"]:first=1}=source;return first}console.log(computedDefaults({}));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function computedDefaults(source){let{first=1}=source;return first}console.log(computedDefaults({}));
```

## prints {"mode":"copy"}: code

```
function computedDefaults(source) {
	const { ["first"]: first = 1 } = source;
	return first;
}
console.log(computedDefaults({}));

```
