## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] name[14,18] :[18,19] name[20,25] =>[26,28] name[29,34] [[34,35] num[35,36] ][36,37] }[38,39] ;[39,40] var[41,44] name[45,51] =[52,53] name[54,59] ;[59,60] name[61,67] .[67,68] name[68,72] =[73,74] name[75,80] =>[81,83] name[84,89] [[89,90] num[90,91] ][91,92] ;[92,93] name[94,101] .[101,102] name[102,105] ([105,106] name[106,112] .[112,113] name[113,117] ([117,118] [[118,119] num[119,120] ,[120,121] name[122,129] .[129,130] name[130,133] ([133,134] string[134,142|135,141]="second" )[142,143] ][143,144] )[144,145] )[145,146] ;[146,147] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="var"
    declarations: VariableDeclarator[4,39]
      id: Identifier[4,9] name="tools"
      init: ObjectExpression[12,39]
        properties: Property[14,37] kind="init"
          key: Identifier[14,18] name="pick"
          value: ArrowFunctionExpression[20,37] expression
            params: Identifier[20,25] name="items"
            body: MemberExpression[29,37] computed
              object: Identifier[29,34] name="items"
              property: Literal[35,36] value=0 raw="0"
  body[1]: VariableDeclaration[41,60] kind="var"
    declarations: VariableDeclarator[45,59]
      id: Identifier[45,51] name="select"
      init: Identifier[54,59] name="tools"
  body[2]: ExpressionStatement[61,93]
    expression: AssignmentExpression[61,92] operator="="
      left: MemberExpression[61,72]
        object: Identifier[61,67] name="select"
        property: Identifier[68,72] name="pick"
      right: ArrowFunctionExpression[75,92] expression
        params: Identifier[75,80] name="items"
        body: MemberExpression[84,92] computed
          object: Identifier[84,89] name="items"
          property: Literal[90,91] value=1 raw="1"
  body[3]: ExpressionStatement[94,147]
    expression: CallExpression[94,146]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments: CallExpression[106,145]
        callee: MemberExpression[106,117]
          object: Identifier[106,112] name="select"
          property: Identifier[113,117] name="pick"
        arguments: ArrayExpression[118,144]
          elements[0]: Literal[119,120] value=3 raw="3"
          elements[1]: CallExpression[122,143]
            callee: MemberExpression[122,133]
              object: Identifier[122,129] name="console"
              property: Identifier[130,133] name="log"
            arguments: Literal[134,142] value="second" raw="\"second\""
```

## prints {"mode":"beautify"}: code

```
var tools = { pick: (items) => items[0] };
var select = tools;
select.pick = (items) => items[1];
console.log(select.pick([3, console.log("second")]));
```

## prints {"mode":"minify"}: code

```
var tools={pick:items=>items[0]};var select=tools;select.pick=items=>items[1];console.log(select.pick([3,console.log("second")]));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false}: code

```
var select={pick:items=>items[0]};select.pick=items=>items[1],console.log(select.pick([3,console.log("second")]));
```

## prints {"mode":"copy"}: code

```
var tools = { pick: items => items[0] };
var select = tools;
select.pick = items => items[1];
console.log(select.pick([3, console.log("second")]));

```
