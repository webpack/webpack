## tokenizes: tokens

```
comment[0,57|2,57|0,2]// var[58,61] name[62,63] ;[63,64] name[65,72] .[72,73] name[73,76] ([76,77] delete[77,83] ([84,85] name[85,86] =[87,88] name[89,92] )[92,93] )[93,94] ;[94,95] name[96,103] .[103,104] name[104,107] ([107,108] delete[108,114] ([115,116] name[116,117] =[118,119] num[120,121] /[122,123] num[124,125] )[125,126] )[126,127] ;[127,128] name[129,136] .[136,137] name[137,140] ([140,141] num[141,142] /[143,144] num[145,146] ,[146,147] name[148,151] ,[151,152] typeof[153,159] ([160,161] num[161,162] /[163,164] num[165,166] )[166,167] ,[167,168] num[169,170] /[171,172] num[173,174] +/-[175,176] string[177,179|178,178]="" )[179,180] ;[180,181] var[182,185] name[186,187] =[188,189] {[190,191] name[192,195] :[195,196] num[197,198] }[199,200] ;[200,201] name[202,209] .[209,210] name[210,213] ([213,214] name[214,215] [[215,216] num[216,217] /[218,219] num[220,221] ][221,222] )[222,223] ;[223,224] end=225
```

## parses: tree

```
Program[0,225] sourceType="module"
  body[0]: VariableDeclaration[58,64] kind="var"
    declarations: VariableDeclarator[62,63]
      id: Identifier[62,63] name="a"
  body[1]: ExpressionStatement[65,95]
    expression: CallExpression[65,94]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: UnaryExpression[77,93] prefix operator="delete"
        argument: AssignmentExpression[85,92] operator="="
          left: Identifier[85,86] name="a"
          right: Identifier[89,92] name="NaN"
  body[2]: ExpressionStatement[96,128]
    expression: CallExpression[96,127]
      callee: MemberExpression[96,107]
        object: Identifier[96,103] name="console"
        property: Identifier[104,107] name="log"
      arguments: UnaryExpression[108,126] prefix operator="delete"
        argument: AssignmentExpression[116,125] operator="="
          left: Identifier[116,117] name="a"
          right: BinaryExpression[120,125] operator="/"
            left: Literal[120,121] value=0 raw="0"
            right: Literal[124,125] value=0 raw="0"
  body[3]: ExpressionStatement[129,181]
    expression: CallExpression[129,180]
      callee: MemberExpression[129,140]
        object: Identifier[129,136] name="console"
        property: Identifier[137,140] name="log"
      arguments[0]: BinaryExpression[141,146] operator="/"
        left: Literal[141,142] value=0 raw="0"
        right: Literal[145,146] value=0 raw="0"
      arguments[1]: Identifier[148,151] name="NaN"
      arguments[2]: UnaryExpression[153,167] prefix operator="typeof"
        argument: BinaryExpression[161,166] operator="/"
          left: Literal[161,162] value=0 raw="0"
          right: Literal[165,166] value=0 raw="0"
      arguments[3]: BinaryExpression[169,179] operator="+"
        left: BinaryExpression[169,174] operator="/"
          left: Literal[169,170] value=0 raw="0"
          right: Literal[173,174] value=0 raw="0"
        right: Literal[177,179] raw="\"\""
  body[4]: VariableDeclaration[182,201] kind="var"
    declarations: VariableDeclarator[186,200]
      id: Identifier[186,187] name="o"
      init: ObjectExpression[190,200]
        properties: Property[192,198] kind="init"
          key: Identifier[192,195] name="NaN"
          value: Literal[197,198] value=1 raw="1"
  body[5]: ExpressionStatement[202,224]
    expression: CallExpression[202,223]
      callee: MemberExpression[202,213]
        object: Identifier[202,209] name="console"
        property: Identifier[210,213] name="log"
      arguments: MemberExpression[214,222] computed
        object: Identifier[214,215] name="o"
        property: BinaryExpression[216,221] operator="/"
          left: Literal[216,217] value=0 raw="0"
          right: Literal[220,221] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var a;
console.log(delete (a = NaN));
console.log(delete (a = 0 / 0));
console.log(0 / 0, NaN, typeof (0 / 0), 0 / 0 + "");
var o = { NaN: 1 };
console.log(o[0 / 0]);
```

## prints {"mode":"minify"}: code

```
var a;console.log(delete(a=NaN));console.log(delete(a=0/0));console.log(0/0,NaN,typeof(0/0),0/0+"");var o={NaN:1};console.log(o[0/0]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(!0),console.log(!0),console.log(NaN,NaN,"number","NaN"),console.log(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a;console.log((a=NaN,!0)),console.log((a=NaN,!0)),console.log(NaN,NaN,"number","NaN");var o={NaN:1};console.log(o.NaN);
```

## prints {"mode":"copy"}: code

```
// `0/0` prints as the global `NaN` it folds to, as long.
var a;
console.log(delete (a = NaN));
console.log(delete (a = 0 / 0));
console.log(0 / 0, NaN, typeof (0 / 0), 0 / 0 + "");
var o = { NaN: 1 };
console.log(o[0 / 0]);

```
