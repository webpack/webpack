## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] ,[21,22] name[23,31] )[31,32] {[33,34] delete[36,42] name[43,48] .[48,49] name[49,56] ;[56,57] name[59,64] .[64,65] name[65,70] &&[71,73] name[74,79] .[79,80] name[80,85] ([85,86] )[86,87] ;[87,88] name[90,95] .[95,96] name[96,100] &&[101,103] name[104,109] .[109,110] name[110,114] ([114,115] )[115,116] ;[116,117] if[119,121] ([122,123] name[123,131] )[131,132] return[133,139] name[140,148] ([148,149] name[149,154] )[154,155] ;[155,156] }[157,158] var[159,162] name[163,168] =[169,170] {[171,172] name[173,180] :[180,181] true[182,186] ,[186,187] name[188,193] ([193,194] )[194,195] {[196,197] name[198,205] .[205,206] name[206,209] ([209,210] string[210,217|211,216]="first" )[217,218] ;[218,219] }[220,221] ,[221,222] name[223,227] ([227,228] )[228,229] {[230,231] name[232,239] .[239,240] name[240,243] ([243,244] string[244,250|245,249]="last" )[250,251] ;[251,252] }[253,254] }[255,256] ;[256,257] name[258,265] .[265,266] name[266,269] ([269,270] name[270,276] ([276,277] name[277,282] ,[282,283] name[284,289] =>[290,292] string[293,302|294,301]="pending" in[303,305] name[306,311] )[311,312] ,[312,313] name[314,320] ([320,321] name[321,326] )[326,327] )[327,328] ;[328,329] end=330
```

## parses: tree

```
Program[0,330] sourceType="module"
  body[0]: FunctionDeclaration[0,158]
    id: Identifier[9,15] name="finish"
    params[0]: Identifier[16,21] name="store"
    params[1]: Identifier[23,31] name="callback"
    body: BlockStatement[33,158]
      body[0]: ExpressionStatement[36,57]
        expression: UnaryExpression[36,56] prefix operator="delete"
          argument: MemberExpression[43,56]
            object: Identifier[43,48] name="store"
            property: Identifier[49,56] name="pending"
      body[1]: ExpressionStatement[59,88]
        expression: LogicalExpression[59,87] operator="&&"
          left: MemberExpression[59,70]
            object: Identifier[59,64] name="store"
            property: Identifier[65,70] name="first"
          right: CallExpression[74,87]
            callee: MemberExpression[74,85]
              object: Identifier[74,79] name="store"
              property: Identifier[80,85] name="first"
      body[2]: ExpressionStatement[90,117]
        expression: LogicalExpression[90,116] operator="&&"
          left: MemberExpression[90,100]
            object: Identifier[90,95] name="store"
            property: Identifier[96,100] name="last"
          right: CallExpression[104,116]
            callee: MemberExpression[104,114]
              object: Identifier[104,109] name="store"
              property: Identifier[110,114] name="last"
      body[3]: IfStatement[119,156]
        test: Identifier[123,131] name="callback"
        consequent: ReturnStatement[133,156]
          argument: CallExpression[140,155]
            callee: Identifier[140,148] name="callback"
            arguments: Identifier[149,154] name="store"
  body[1]: VariableDeclaration[159,257] kind="var"
    declarations: VariableDeclarator[163,256]
      id: Identifier[163,168] name="entry"
      init: ObjectExpression[171,256]
        properties[0]: Property[173,186] kind="init"
          key: Identifier[173,180] name="pending"
          value: Literal[182,186] value=true raw="true"
        properties[1]: Property[188,221] method kind="init"
          key: Identifier[188,193] name="first"
          value: FunctionExpression[193,221]
            body: BlockStatement[196,221]
              body: ExpressionStatement[198,219]
                expression: CallExpression[198,218]
                  callee: MemberExpression[198,209]
                    object: Identifier[198,205] name="console"
                    property: Identifier[206,209] name="log"
                  arguments: Literal[210,217] value="first" raw="\"first\""
        properties[2]: Property[223,254] method kind="init"
          key: Identifier[223,227] name="last"
          value: FunctionExpression[227,254]
            body: BlockStatement[230,254]
              body: ExpressionStatement[232,252]
                expression: CallExpression[232,251]
                  callee: MemberExpression[232,243]
                    object: Identifier[232,239] name="console"
                    property: Identifier[240,243] name="log"
                  arguments: Literal[244,250] value="last" raw="\"last\""
  body[2]: ExpressionStatement[258,329]
    expression: CallExpression[258,328]
      callee: MemberExpression[258,269]
        object: Identifier[258,265] name="console"
        property: Identifier[266,269] name="log"
      arguments[0]: CallExpression[270,312]
        callee: Identifier[270,276] name="finish"
        arguments[0]: Identifier[277,282] name="entry"
        arguments[1]: ArrowFunctionExpression[284,311] expression
          params: Identifier[284,289] name="value"
          body: BinaryExpression[293,311] operator="in"
            left: Literal[293,302] value="pending" raw="\"pending\""
            right: Identifier[306,311] name="value"
      arguments[1]: CallExpression[314,327]
        callee: Identifier[314,320] name="finish"
        arguments: Identifier[321,326] name="entry"
```

## prints {"mode":"beautify"}: code

```
function finish(store, callback) {
  delete store.pending;
  store.first && store.first();
  store.last && store.last();
  if (callback) return callback(store);
}
var entry = {
  pending: true,
  first() {
    console.log("first");
  },
  last() {
    console.log("last");
  },
};
console.log(finish(entry, (value) => "pending" in value), finish(entry));
```

## prints {"mode":"minify"}: code

```
function finish(store,callback){delete store.pending;store.first&&store.first();store.last&&store.last();if(callback)return callback(store)}var entry={pending:true,first(){console.log("first")},last(){console.log("last")}};console.log(finish(entry,value=>"pending"in value),finish(entry));
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function finish(store,callback){if(delete store.pending,store.first&&store.first(),store.last&&store.last(),callback)return callback(store)}var entry={pending:!0,first(){console.log("first")},last(){console.log("last")}};console.log(finish(entry,value=>"pending"in value),finish(entry));
```

## prints {"mode":"copy"}: code

```
function finish(store, callback) {
	delete store.pending;
	store.first && store.first();
	store.last && store.last();
	if (callback) return callback(store);
}
var entry = { pending: true, first() { console.log("first"); }, last() { console.log("last"); } };
console.log(finish(entry, value => "pending" in value), finish(entry));

```
