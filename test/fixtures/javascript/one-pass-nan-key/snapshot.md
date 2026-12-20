## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] name[12,21] :[21,22] num[23,24] ,[24,25] name[26,29] :[29,30] num[31,32] ,[32,33] name[34,42] :[42,43] num[44,45] ,[45,46] string[47,58|48,57]="-Infinity" :[58,59] num[60,61] ,[61,62] null[63,67] :[67,68] num[69,70] }[71,72] ;[72,73] name[74,81] .[81,82] name[82,85] ([85,86] name[86,89] [[89,90] void[90,94] num[95,96] ][96,97] ,[97,98] name[99,102] [[102,103] num[103,104] /[105,106] num[107,108] ][108,109] ,[109,110] name[111,114] [[114,115] name[115,118] ][118,119] ,[119,120] name[121,124] [[124,125] string[125,130|126,129]="NaN" ][130,131] ,[131,132] name[133,136] [[136,137] num[137,138] /[139,140] num[141,142] ][142,143] ,[143,144] name[145,148] [[148,149] null[149,153] ][153,154] )[154,155] ;[155,156] name[157,164] .[164,165] name[165,168] ([168,169] name[169,172] .[172,173] name[173,176] ,[176,177] num[178,179] /[180,181] num[182,183] ,[183,184] [[185,186] num[186,187] /[188,189] num[190,191] ][191,192] .[192,193] name[193,200] ([200,201] name[201,204] )[204,205] )[205,206] ;[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
  body[0]: VariableDeclaration[0,73] kind="var"
    declarations: VariableDeclarator[4,72]
      id: Identifier[4,7] name="obj"
      init: ObjectExpression[10,72]
        properties[0]: Property[12,24] kind="init"
          key: Identifier[12,21] name="undefined"
          value: Literal[23,24] value=1 raw="1"
        properties[1]: Property[26,32] kind="init"
          key: Identifier[26,29] name="NaN"
          value: Literal[31,32] value=2 raw="2"
        properties[2]: Property[34,45] kind="init"
          key: Identifier[34,42] name="Infinity"
          value: Literal[44,45] value=3 raw="3"
        properties[3]: Property[47,61] kind="init"
          key: Literal[47,58] value="-Infinity" raw="\"-Infinity\""
          value: Literal[60,61] value=4 raw="4"
        properties[4]: Property[63,70] kind="init"
          key: Identifier[63,67] name="null"
          value: Literal[69,70] value=5 raw="5"
  body[1]: ExpressionStatement[74,156]
    expression: CallExpression[74,155]
      callee: MemberExpression[74,85]
        object: Identifier[74,81] name="console"
        property: Identifier[82,85] name="log"
      arguments[0]: MemberExpression[86,97] computed
        object: Identifier[86,89] name="obj"
        property: UnaryExpression[90,96] prefix operator="void"
          argument: Literal[95,96] value=0 raw="0"
      arguments[1]: MemberExpression[99,109] computed
        object: Identifier[99,102] name="obj"
        property: BinaryExpression[103,108] operator="/"
          left: Literal[103,104] value=0 raw="0"
          right: Literal[107,108] value=0 raw="0"
      arguments[2]: MemberExpression[111,119] computed
        object: Identifier[111,114] name="obj"
        property: Identifier[115,118] name="NaN"
      arguments[3]: MemberExpression[121,131] computed
        object: Identifier[121,124] name="obj"
        property: Literal[125,130] value="NaN" raw="\"NaN\""
      arguments[4]: MemberExpression[133,143] computed
        object: Identifier[133,136] name="obj"
        property: BinaryExpression[137,142] operator="/"
          left: Literal[137,138] value=1 raw="1"
          right: Literal[141,142] value=0 raw="0"
      arguments[5]: MemberExpression[145,154] computed
        object: Identifier[145,148] name="obj"
        property: Literal[149,153] raw="null"
  body[2]: ExpressionStatement[157,207]
    expression: CallExpression[157,206]
      callee: MemberExpression[157,168]
        object: Identifier[157,164] name="console"
        property: Identifier[165,168] name="log"
      arguments[0]: MemberExpression[169,176]
        object: Identifier[169,172] name="obj"
        property: Identifier[173,176] name="NaN"
      arguments[1]: BinaryExpression[178,183] operator="/"
        left: Literal[178,179] value=0 raw="0"
        right: Literal[182,183] value=0 raw="0"
      arguments[2]: CallExpression[185,205]
        callee: MemberExpression[185,200]
          object: ArrayExpression[185,192]
            elements: BinaryExpression[186,191] operator="/"
              left: Literal[186,187] value=0 raw="0"
              right: Literal[190,191] value=0 raw="0"
          property: Identifier[193,200] name="indexOf"
        arguments: Identifier[201,204] name="NaN"
```

## prints {"mode":"beautify"}: code

```
var obj = { undefined: 1, NaN: 2, Infinity: 3, "-Infinity": 4, null: 5 };
console.log(
  obj[void 0],
  obj[0 / 0],
  obj[NaN],
  obj["NaN"],
  obj[1 / 0],
  obj[null]
);
console.log(obj.NaN, 0 / 0, [0 / 0].indexOf(NaN));
```

## prints {"mode":"minify"}: code

```
var obj={undefined:1,NaN:2,Infinity:3,"-Infinity":4,null:5};console.log(obj[void 0],obj[0/0],obj[NaN],obj["NaN"],obj[1/0],obj[null]);console.log(obj.NaN,0/0,[0/0].indexOf(NaN));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var obj={undefined:1,NaN:2,Infinity:3,"-Infinity":4,null:5};console.log(1,obj.NaN,2,2,obj[1/0],5),console.log(2,NaN,[NaN].indexOf(NaN));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var obj={undefined:1,NaN:2,Infinity:3,"-Infinity":4,null:5};console.log(obj[void 0],obj.NaN,obj.NaN,obj.NaN,obj[1/0],obj.null),console.log(obj.NaN,NaN,[NaN].indexOf(NaN));
```

## prints {"mode":"copy"}: code

```
var obj = { undefined: 1, NaN: 2, Infinity: 3, "-Infinity": 4, null: 5 };
console.log(obj[void 0], obj[0 / 0], obj[NaN], obj["NaN"], obj[1 / 0], obj[null]);
console.log(obj.NaN, 0 / 0, [0 / 0].indexOf(NaN));

```
