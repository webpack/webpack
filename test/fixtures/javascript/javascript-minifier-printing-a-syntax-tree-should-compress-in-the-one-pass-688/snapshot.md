## tokenizes: tokens

```
name[0,7] .[7,8] name[8,22] ([22,23] name[23,28] .[28,29] name[29,38] ,[38,39] string[39,47|40,46]="concat" ,[47,48] name[48,49] )[49,50] ;[50,51] name[51,58] .[58,59] name[59,62] ([62,63] name[63,67] ,[67,68] string[68,73|69,72]="abs" ,[73,74] name[74,75] )[75,76] ;[76,77] name[77,78] =[78,79] [[79,80] [[80,81] num[81,82] ][82,83] .[83,84] name[84,90] ([90,91] num[91,92] )[92,93] ,[93,94] name[94,98] .[98,99] name[99,102] ([102,103] +/-[103,104] num[104,105] )[105,106] ][106,107] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: ExpressionStatement[0,51]
    expression: CallExpression[0,50]
      callee: MemberExpression[0,22]
        object: Identifier[0,7] name="Reflect"
        property: Identifier[8,22] name="defineProperty"
      arguments[0]: MemberExpression[23,38]
        object: Identifier[23,28] name="Array"
        property: Identifier[29,38] name="prototype"
      arguments[1]: Literal[39,47] value="concat" raw="\"concat\""
      arguments[2]: Identifier[48,49] name="d"
  body[1]: ExpressionStatement[51,77]
    expression: CallExpression[51,76]
      callee: MemberExpression[51,62]
        object: Identifier[51,58] name="Reflect"
        property: Identifier[59,62] name="set"
      arguments[0]: Identifier[63,67] name="Math"
      arguments[1]: Literal[68,73] value="abs" raw="\"abs\""
      arguments[2]: Identifier[74,75] name="f"
  body[2]: ExpressionStatement[77,107]
    expression: AssignmentExpression[77,107] operator="="
      left: Identifier[77,78] name="x"
      right: ArrayExpression[79,107]
        elements[0]: CallExpression[80,93]
          callee: MemberExpression[80,90]
            object: ArrayExpression[80,83]
              elements: Literal[81,82] value=1 raw="1"
            property: Identifier[84,90] name="concat"
          arguments: Literal[91,92] value=2 raw="2"
        elements[1]: CallExpression[94,106]
          callee: MemberExpression[94,102]
            object: Identifier[94,98] name="Math"
            property: Identifier[99,102] name="abs"
          arguments: UnaryExpression[103,105] prefix operator="-"
            argument: Literal[104,105] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Reflect.defineProperty(Array.prototype, "concat", d);
Reflect.set(Math, "abs", f);
x = [[1].concat(2), Math.abs(-1)];
```

## prints {"mode":"minify"}: code

```
Reflect.defineProperty(Array.prototype,"concat",d);Reflect.set(Math,"abs",f);x=[[1].concat(2),Math.abs(-1)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Reflect.defineProperty(Array.prototype,"concat",d),Reflect.set(Math,"abs",f),x=[[1].concat(2),Math.abs(-1)];
```

## prints {"mode":"copy"}: code

```
Reflect.defineProperty(Array.prototype,"concat",d);Reflect.set(Math,"abs",f);x=[[1].concat(2),Math.abs(-1)]
```
