## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,28] .[28,29] name[29,38] ,[38,39] name[39,40] )[40,41] ;[41,42] name[42,43] ([43,44] name[44,48] ,[48,49] [[49,50] name[50,56] ][56,57] ,[57,58] {[58,59] name[59,60] :[60,61] name[61,67] }[67,68] )[68,69] ;[69,70] name[70,76] .[76,77] name[77,81] ([81,82] name[82,86] )[86,87] ;[87,88] name[88,94] [[94,95] name[95,96] ][96,97] ([97,98] name[98,102] )[102,103] ;[103,104] name[104,105] =[105,106] [[106,107] name[107,111] .[111,112] name[112,115] ([115,116] +/-[116,117] num[117,118] )[118,119] ,[119,120] ([120,121] num[121,122] )[122,123] .[123,124] name[124,131] ([131,132] num[132,133] )[133,134] ,[134,135] string[135,138|136,137]="a" .[138,139] name[139,145] ([145,146] string[146,149|147,148]="b" )[149,150] ][150,151] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: ExpressionStatement[0,42]
    expression: CallExpression[0,41]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="setPrototypeOf"
      arguments[0]: MemberExpression[22,38]
        object: Identifier[22,28] name="Number"
        property: Identifier[29,38] name="prototype"
      arguments[1]: Identifier[39,40] name="p"
  body[1]: ExpressionStatement[42,70]
    expression: CallExpression[42,69]
      callee: Identifier[42,43] name="g"
      arguments[0]: Identifier[44,48] name="Math"
      arguments[1]: ArrayExpression[49,57]
        elements: Identifier[50,56] name="String"
      arguments[2]: ObjectExpression[58,68]
        properties: Property[59,67] kind="init"
          key: Identifier[59,60] name="a"
          value: Identifier[61,67] name="Number"
  body[2]: ExpressionStatement[70,88]
    expression: CallExpression[70,87]
      callee: MemberExpression[70,81]
        object: Identifier[70,76] name="Object"
        property: Identifier[77,81] name="keys"
      arguments: Identifier[82,86] name="Math"
  body[3]: ExpressionStatement[88,104]
    expression: CallExpression[88,103]
      callee: MemberExpression[88,97] computed
        object: Identifier[88,94] name="Object"
        property: Identifier[95,96] name="k"
      arguments: Identifier[98,102] name="Math"
  body[4]: ExpressionStatement[104,151]
    expression: AssignmentExpression[104,151] operator="="
      left: Identifier[104,105] name="x"
      right: ArrayExpression[106,151]
        elements[0]: CallExpression[107,119]
          callee: MemberExpression[107,115]
            object: Identifier[107,111] name="Math"
            property: Identifier[112,115] name="abs"
          arguments: UnaryExpression[116,118] prefix operator="-"
            argument: Literal[117,118] value=1 raw="1"
        elements[1]: CallExpression[120,134]
          callee: MemberExpression[120,131]
            object: Literal[121,122] value=1 raw="1"
            property: Identifier[124,131] name="toFixed"
          arguments: Literal[132,133] value=1 raw="1"
        elements[2]: CallExpression[135,150]
          callee: MemberExpression[135,145]
            object: Literal[135,138] value="a" raw="\"a\""
            property: Identifier[139,145] name="concat"
          arguments: Literal[146,149] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
Object.setPrototypeOf(Number.prototype, p);
g(Math, [String], { a: Number });
Object.keys(Math);
Object[k](Math);
x = [Math.abs(-1), 1..toFixed(1), "a".concat("b")];
```

## prints {"mode":"minify"}: code

```
Object.setPrototypeOf(Number.prototype,p);g(Math,[String],{a:Number});Object.keys(Math);Object[k](Math);x=[Math.abs(-1),1..toFixed(1),"a".concat("b")];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Object.setPrototypeOf(Number.prototype,p),g(Math,[String],{a:Number}),Object.keys(Math),Object[k](Math),x=[1,1..toFixed(1),"ab"];
```

## prints {"mode":"copy"}: code

```
Object.setPrototypeOf(Number.prototype,p);g(Math,[String],{a:Number});Object.keys(Math);Object[k](Math);x=[Math.abs(-1),(1).toFixed(1),"a".concat("b")]
```
