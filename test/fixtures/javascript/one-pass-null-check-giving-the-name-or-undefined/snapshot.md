## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] name[31,36] ==/!=/===/!==[37,39] null[40,44] ?[45,46] name[47,52] :[53,54] void[55,59] num[60,61] ;[61,62] }[63,64] function[65,73] name[74,81] ([81,82] name[82,87] )[87,88] {[89,90] return[92,98] name[99,104] ==/!=/===/!==[105,107] null[108,112] ?[113,114] name[115,124] :[125,126] name[127,132] ;[132,133] }[134,135] function[136,144] name[145,151] ([151,152] name[152,157] )[157,158] {[159,160] return[162,168] name[169,174] ==/!=/===/!==[175,177] null[178,182] ?[183,184] name[185,190] .[190,191] name[191,197] :[198,199] void[200,204] num[205,206] ;[206,207] }[208,209] name[210,217] .[217,218] name[218,221] ([221,222] name[224,228] ([228,229] null[229,233] )[233,234] ,[234,235] name[237,241] ([241,242] void[242,246] num[247,248] )[248,249] ,[249,250] name[252,256] ([256,257] num[257,258] )[258,259] ,[259,260] name[262,266] ([266,267] string[267,269|268,268]="" )[269,270] ,[270,271] name[273,280] ([280,281] null[281,285] )[285,286] ,[286,287] name[289,296] ([296,297] false[297,302] )[302,303] ,[303,304] name[306,312] ([312,313] string[313,317|314,316]="ab" )[317,318] ,[318,319] name[321,327] ([327,328] null[328,332] )[332,333] )[334,335] ;[335,336] end=337
```

## parses: tree

```
Program[0,337] sourceType="module"
  body[0]: FunctionDeclaration[0,64]
    id: Identifier[9,13] name="kept"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,64]
      body: ReturnStatement[24,62]
        argument: ConditionalExpression[31,61]
          test: BinaryExpression[31,44] operator="!="
            left: Identifier[31,36] name="value"
            right: Literal[40,44] raw="null"
          consequent: Identifier[47,52] name="value"
          alternate: UnaryExpression[55,61] prefix operator="void"
            argument: Literal[60,61] value=0 raw="0"
  body[1]: FunctionDeclaration[65,135]
    id: Identifier[74,81] name="swapped"
    params: Identifier[82,87] name="value"
    body: BlockStatement[89,135]
      body: ReturnStatement[92,133]
        argument: ConditionalExpression[99,132]
          test: BinaryExpression[99,112] operator="=="
            left: Identifier[99,104] name="value"
            right: Literal[108,112] raw="null"
          consequent: Identifier[115,124] name="undefined"
          alternate: Identifier[127,132] name="value"
  body[2]: FunctionDeclaration[136,209]
    id: Identifier[145,151] name="member"
    params: Identifier[152,157] name="value"
    body: BlockStatement[159,209]
      body: ReturnStatement[162,207]
        argument: ConditionalExpression[169,206]
          test: BinaryExpression[169,182] operator="!="
            left: Identifier[169,174] name="value"
            right: Literal[178,182] raw="null"
          consequent: MemberExpression[185,197]
            object: Identifier[185,190] name="value"
            property: Identifier[191,197] name="length"
          alternate: UnaryExpression[200,206] prefix operator="void"
            argument: Literal[205,206] value=0 raw="0"
  body[3]: ExpressionStatement[210,336]
    expression: CallExpression[210,335]
      callee: MemberExpression[210,221]
        object: Identifier[210,217] name="console"
        property: Identifier[218,221] name="log"
      arguments[0]: CallExpression[224,234]
        callee: Identifier[224,228] name="kept"
        arguments: Literal[229,233] raw="null"
      arguments[1]: CallExpression[237,249]
        callee: Identifier[237,241] name="kept"
        arguments: UnaryExpression[242,248] prefix operator="void"
          argument: Literal[247,248] value=0 raw="0"
      arguments[2]: CallExpression[252,259]
        callee: Identifier[252,256] name="kept"
        arguments: Literal[257,258] value=0 raw="0"
      arguments[3]: CallExpression[262,270]
        callee: Identifier[262,266] name="kept"
        arguments: Literal[267,269] raw="\"\""
      arguments[4]: CallExpression[273,286]
        callee: Identifier[273,280] name="swapped"
        arguments: Literal[281,285] raw="null"
      arguments[5]: CallExpression[289,303]
        callee: Identifier[289,296] name="swapped"
        arguments: Literal[297,302] value=false raw="false"
      arguments[6]: CallExpression[306,318]
        callee: Identifier[306,312] name="member"
        arguments: Literal[313,317] value="ab" raw="\"ab\""
      arguments[7]: CallExpression[321,333]
        callee: Identifier[321,327] name="member"
        arguments: Literal[328,332] raw="null"
```

## prints {"mode":"beautify"}: code

```
function kept(value) {
  return value != null ? value : void 0;
}
function swapped(value) {
  return value == null ? undefined : value;
}
function member(value) {
  return value != null ? value.length : void 0;
}
console.log(
  kept(null),
  kept(void 0),
  kept(0),
  kept(""),
  swapped(null),
  swapped(false),
  member("ab"),
  member(null)
);
```

## prints {"mode":"minify"}: code

```
function kept(value){return value!=null?value:void 0}function swapped(value){return value==null?undefined:value}function member(value){return value!=null?value.length:void 0}console.log(kept(null),kept(void 0),kept(0),kept(""),swapped(null),swapped(false),member("ab"),member(null));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function kept(value){return value??void 0}function swapped(value){return value??void 0}function member(value){return value?.length}console.log(kept(null),kept(void 0),kept(0),kept(``),swapped(null),swapped(!1),member(`ab`),member(null));
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020}: code

```
function kept(e){return e??void 0}function swapped(e){return e??void 0}function member(e){return e?.length}console.log(kept(null),kept(void 0),kept(0),kept(``),swapped(null),swapped(!1),member(`ab`),member(null));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function kept(value){return value!=null?value:void 0}function swapped(value){return value==null?void 0:value}function member(value){return value!=null?value.length:void 0}console.log(kept(null),kept(void 0),kept(0),kept(""),swapped(null),swapped(!1),member("ab"),member(null));
```

## prints {"mode":"copy"}: code

```
function kept(value) {
	return value != null ? value : void 0;
}
function swapped(value) {
	return value == null ? undefined : value;
}
function member(value) {
	return value != null ? value.length : void 0;
}
console.log(
	kept(null),
	kept(void 0),
	kept(0),
	kept(""),
	swapped(null),
	swapped(false),
	member("ab"),
	member(null)
);

```
