## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[13,17] ,[17,18] name[19,25] =[26,27] num[28,29] }[30,31] ,[31,32] name[33,38] )[38,39] {[40,41] return[42,48] {[49,50] name[51,55] ,[55,56] name[57,63] ,[63,64] name[65,70] }[71,72] ;[72,73] }[74,75] name[76,80] ([80,81] name[81,82] ([82,83] {[83,84] name[85,89] :[89,90] num[91,92] }[93,94] ,[94,95] num[96,97] )[97,98] .[98,99] name[99,104] )[104,105] ;[105,106] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: FunctionDeclaration[0,75]
    id: Identifier[9,10] name="f"
    params[0]: ObjectPattern[11,31]
      properties[0]: Property[13,17] shorthand kind="init"
        key: Identifier[13,17] name="zKey"
        value: Identifier[13,17] name="zKey"
      properties[1]: Property[19,29] shorthand kind="init"
        key: Identifier[19,25] name="zOther"
        value: AssignmentPattern[19,29]
          left: Identifier[19,25] name="zOther"
          right: Literal[28,29] value=1 raw="1"
    params[1]: Identifier[33,38] name="zLast"
    body: BlockStatement[40,75]
      body: ReturnStatement[42,73]
        argument: ObjectExpression[49,72]
          properties[0]: Property[51,55] shorthand kind="init"
            key: Identifier[51,55] name="zKey"
            value: Identifier[51,55] name="zKey"
          properties[1]: Property[57,63] shorthand kind="init"
            key: Identifier[57,63] name="zOther"
            value: Identifier[57,63] name="zOther"
          properties[2]: Property[65,70] shorthand kind="init"
            key: Identifier[65,70] name="zLast"
            value: Identifier[65,70] name="zLast"
  body[1]: ExpressionStatement[76,106]
    expression: CallExpression[76,105]
      callee: Identifier[76,80] name="sink"
      arguments: MemberExpression[81,104]
        object: CallExpression[81,98]
          callee: Identifier[81,82] name="f"
          arguments[0]: ObjectExpression[83,94]
            properties: Property[85,92] kind="init"
              key: Identifier[85,89] name="zKey"
              value: Literal[91,92] value=1 raw="1"
          arguments[1]: Literal[96,97] value=2 raw="2"
        property: Identifier[99,104] name="zLast"
```

## prints {"mode":"beautify"}: code

```
function f({ zKey, zOther = 1 }, zLast) {
  return { zKey: zKey, zOther: zOther, zLast: zLast };
}
sink(f({ zKey: 1 }, 2).zLast);
```

## prints {"mode":"minify"}: code

```
function f({zKey,zOther=1},zLast){return{zKey:zKey,zOther:zOther,zLast:zLast}}sink(f({zKey:1},2).zLast);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":{"properties":{}}}: code

```
function f({K:zKey,L:zOther=1},z){return{K:zKey,L:zOther,i:z}}sink(f({K:1},2).i);
```

## prints {"mode":"copy"}: code

```
function f({ zKey, zOther = 1 }, zLast) { return { zKey, zOther, zLast }; } sink(f({ zKey: 1 }, 2).zLast);
```
