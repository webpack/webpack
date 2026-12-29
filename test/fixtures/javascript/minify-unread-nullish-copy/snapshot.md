## tokenizes: tokens

```
var[0,3] name[4,9] ,[9,10] name[11,17] ;[17,18] name[19,22] name[23,26] =[27,28] {[29,30] name[32,35] name[36,37] ([37,38] )[38,39] {[40,41] name[44,51] .[51,52] name[52,55] ([55,56] string[56,61|57,60]="get" )[61,62] ;[62,63] return[66,72] null[73,77] ;[77,78] }[80,81] }[82,83] ;[83,84] ([85,86] name[86,91] =[92,93] name[94,97] .[97,98] name[98,99] )[99,100] ==/!=/===/!==[101,104] null[105,109] &&[110,112] name[113,118] ==/!=/===/!==[119,122] void[123,127] num[128,129] ?[130,131] name[132,137] :[138,139] name[140,143] .[143,144] name[144,145] =[146,147] num[148,149] ;[149,150] ([151,152] name[152,158] =[159,160] name[161,164] .[164,165] name[165,166] )[166,167] ==/!=/===/!==[168,171] null[172,176] ||[177,179] name[180,186] ==/!=/===/!==[187,190] void[191,195] num[196,197] ?[198,199] name[200,203] .[203,204] name[204,205] =[206,207] num[208,209] :[210,211] name[212,218] ;[218,219] name[220,227] .[227,228] name[228,231] ([231,232] name[232,235] .[235,236] name[236,237] ,[237,238] name[239,242] .[242,243] name[243,244] )[244,245] ;[245,246] end=247
```

## parses: tree

```
Program[0,247] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,9] name="first"
    declarations[1]: VariableDeclarator[11,17]
      id: Identifier[11,17] name="second"
  body[1]: VariableDeclaration[19,84] kind="let"
    declarations: VariableDeclarator[23,83]
      id: Identifier[23,26] name="box"
      init: ObjectExpression[29,83]
        properties: Property[32,81] kind="get"
          key: Identifier[36,37] name="x"
          value: FunctionExpression[37,81]
            body: BlockStatement[40,81]
              body[0]: ExpressionStatement[44,63]
                expression: CallExpression[44,62]
                  callee: MemberExpression[44,55]
                    object: Identifier[44,51] name="console"
                    property: Identifier[52,55] name="log"
                  arguments: Literal[56,61] value="get" raw="\"get\""
              body[1]: ReturnStatement[66,78]
                argument: Literal[73,77] raw="null"
  body[2]: ExpressionStatement[85,150]
    expression: ConditionalExpression[85,149]
      test: LogicalExpression[85,129] operator="&&"
        left: BinaryExpression[85,109] operator="!=="
          left: AssignmentExpression[86,99] operator="="
            left: Identifier[86,91] name="first"
            right: MemberExpression[94,99]
              object: Identifier[94,97] name="box"
              property: Identifier[98,99] name="x"
          right: Literal[105,109] raw="null"
        right: BinaryExpression[113,129] operator="!=="
          left: Identifier[113,118] name="first"
          right: UnaryExpression[123,129] prefix operator="void"
            argument: Literal[128,129] value=0 raw="0"
      consequent: Identifier[132,137] name="first"
      alternate: AssignmentExpression[140,149] operator="="
        left: MemberExpression[140,145]
          object: Identifier[140,143] name="box"
          property: Identifier[144,145] name="y"
        right: Literal[148,149] value=1 raw="1"
  body[3]: ExpressionStatement[151,219]
    expression: ConditionalExpression[151,218]
      test: LogicalExpression[151,197] operator="||"
        left: BinaryExpression[151,176] operator="==="
          left: AssignmentExpression[152,166] operator="="
            left: Identifier[152,158] name="second"
            right: MemberExpression[161,166]
              object: Identifier[161,164] name="box"
              property: Identifier[165,166] name="x"
          right: Literal[172,176] raw="null"
        right: BinaryExpression[180,197] operator="==="
          left: Identifier[180,186] name="second"
          right: UnaryExpression[191,197] prefix operator="void"
            argument: Literal[196,197] value=0 raw="0"
      consequent: AssignmentExpression[200,209] operator="="
        left: MemberExpression[200,205]
          object: Identifier[200,203] name="box"
          property: Identifier[204,205] name="z"
        right: Literal[208,209] value=2 raw="2"
      alternate: Identifier[212,218] name="second"
  body[4]: ExpressionStatement[220,246]
    expression: CallExpression[220,245]
      callee: MemberExpression[220,231]
        object: Identifier[220,227] name="console"
        property: Identifier[228,231] name="log"
      arguments[0]: MemberExpression[232,237]
        object: Identifier[232,235] name="box"
        property: Identifier[236,237] name="y"
      arguments[1]: MemberExpression[239,244]
        object: Identifier[239,242] name="box"
        property: Identifier[243,244] name="z"
```

## prints {"mode":"beautify"}: code

```
var first, second;
let box = {
  get x() {
    console.log("get");
    return null;
  },
};
(first = box.x) !== null && first !== void 0 ? first : box.y = 1;
(second = box.x) === null || second === void 0 ? box.z = 2 : second;
console.log(box.y, box.z);
```

## prints {"mode":"minify"}: code

```
var first,second;let box={get x(){console.log("get");return null}};(first=box.x)!==null&&first!==void 0?first:box.y=1;(second=box.x)===null||second===void 0?box.z=2:second;console.log(box.y,box.z);
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
var first,second;let box={get x(){return console.log("get"),null}};(first=box.x)!=null||(box.y=1),(second=box.x)==null&&(box.z=2),console.log(box.y,box.z);
```

## prints {"mode":"copy"}: code

```
var first, second;
let box = {
	get x() {
		console.log("get");
		return null;
	}
};
(first = box.x) !== null && first !== void 0 ? first : box.y = 1;
(second = box.x) === null || second === void 0 ? box.z = 2 : second;
console.log(box.y, box.z);

```
