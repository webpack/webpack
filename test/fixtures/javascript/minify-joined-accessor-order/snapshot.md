## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] [[14,15] ][15,16] ,[16,17] name[18,24] =[25,26] {[27,28] name[30,33] name[34,39] ([39,40] )[40,41] {[42,43] name[44,49] .[49,50] name[50,54] ([54,55] string[55,60|56,59]="get" )[60,61] ;[61,62] return[63,69] num[70,71] ;[71,72] }[73,74] ,[74,75] name[77,80] name[81,86] ([86,87] name[87,91] )[91,92] {[93,94] name[95,100] .[100,101] name[101,105] ([105,106] name[106,110] )[110,111] ;[111,112] }[113,114] }[115,116] ;[116,117] name[118,123] .[123,124] name[124,128] ([128,129] string[129,137|130,136]="before" )[137,138] ,[138,139] name[140,146] .[146,147] name[147,152] _=[153,155] num[156,157] ;[157,158] name[159,166] .[166,167] name[167,170] ([170,171] name[171,176] .[176,177] name[177,181] ([181,182] )[182,183] )[183,184] ;[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: VariableDeclaration[0,117] kind="const"
    declarations[0]: VariableDeclarator[6,16]
      id: Identifier[6,11] name="trace"
      init: ArrayExpression[14,16]
    declarations[1]: VariableDeclarator[18,116]
      id: Identifier[18,24] name="holder"
      init: ObjectExpression[27,116]
        properties[0]: Property[30,74] kind="get"
          key: Identifier[34,39] name="value"
          value: FunctionExpression[39,74]
            body: BlockStatement[42,74]
              body[0]: ExpressionStatement[44,62]
                expression: CallExpression[44,61]
                  callee: MemberExpression[44,54]
                    object: Identifier[44,49] name="trace"
                    property: Identifier[50,54] name="push"
                  arguments: Literal[55,60] value="get" raw="\"get\""
              body[1]: ReturnStatement[63,72]
                argument: Literal[70,71] value=2 raw="2"
        properties[1]: Property[77,114] kind="set"
          key: Identifier[81,86] name="value"
          value: FunctionExpression[86,114]
            params: Identifier[87,91] name="next"
            body: BlockStatement[93,114]
              body: ExpressionStatement[95,112]
                expression: CallExpression[95,111]
                  callee: MemberExpression[95,105]
                    object: Identifier[95,100] name="trace"
                    property: Identifier[101,105] name="push"
                  arguments: Identifier[106,110] name="next"
  body[1]: ExpressionStatement[118,158]
    expression: SequenceExpression[118,157]
      expressions[0]: CallExpression[118,138]
        callee: MemberExpression[118,128]
          object: Identifier[118,123] name="trace"
          property: Identifier[124,128] name="push"
        arguments: Literal[129,137] value="before" raw="\"before\""
      expressions[1]: AssignmentExpression[140,157] operator="+="
        left: MemberExpression[140,152]
          object: Identifier[140,146] name="holder"
          property: Identifier[147,152] name="value"
        right: Literal[156,157] value=1 raw="1"
  body[2]: ExpressionStatement[159,185]
    expression: CallExpression[159,184]
      callee: MemberExpression[159,170]
        object: Identifier[159,166] name="console"
        property: Identifier[167,170] name="log"
      arguments: CallExpression[171,183]
        callee: MemberExpression[171,181]
          object: Identifier[171,176] name="trace"
          property: Identifier[177,181] name="join"
```

## prints {"mode":"beautify"}: code

```
const trace = [],
holder = {
  get value() {
    trace.push("get");
    return 2;
  },
  set value(next) {
    trace.push(next);
  },
};
trace.push("before"), holder.value += 1;
console.log(trace.join());
```

## prints {"mode":"minify"}: code

```
const trace=[],holder={get value(){trace.push("get");return 2},set value(next){trace.push(next)}};trace.push("before"),holder.value+=1;console.log(trace.join());
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
let o=[];o.push("before"),{get value(){return o.push("get"),2},set value(r){o.push(r)}}.value+=1,console.log(o.join());
```

## prints {"mode":"copy"}: code

```
const trace = [], holder = {
	get value() { trace.push("get"); return 2; },
	set value(next) { trace.push(next); }
};
trace.push("before"), holder.value += 1;
console.log(trace.join());

```
