## tokenizes: tokens

```
name[0,3] name[4,8] ;[8,9] name[10,13] name[14,18] ;[18,19] export[20,26] function[27,35] name[36,41] ([41,42] name[42,47] )[47,48] {[49,50] if[52,54] ([55,56] name[56,60] )[60,61] name[62,66] ([66,67] name[67,72] )[72,73] ;[73,74] if[76,78] ([79,80] !/~[80,81] name[81,85] )[85,86] name[87,94] .[94,95] name[95,98] ([98,99] string[99,108|100,107]="no hook" )[108,109] ;[109,110] name[112,119] .[119,120] name[120,123] ([123,124] name[124,128] ?[129,130] name[131,135] ([135,136] name[136,141] )[141,142] :[143,144] name[145,150] ,[150,151] name[152,156] &&[157,159] name[160,164] ([164,165] name[165,170] )[170,171] ,[171,172] name[173,177] ||[178,180] name[181,186] )[186,187] ;[187,188] }[189,190] export[191,197] function[198,206] name[207,214] ([214,215] name[215,219] )[219,220] {[221,222] name[224,228] =[229,230] name[231,235] ;[235,236] }[237,238] export[239,245] function[246,254] name[255,258] ([258,259] name[259,264] )[264,265] {[266,267] return[269,275] name[276,280] ?[281,282] name[283,287] ([287,288] name[288,293] )[293,294] :[295,296] name[297,302] ;[302,303] }[304,305] name[306,311] ([311,312] num[312,313] )[313,314] ;[314,315] name[316,323] ([323,324] ([324,325] name[325,330] )[330,331] =>[332,334] name[335,340] *[341,342] num[343,344] )[344,345] ;[345,346] name[347,354] .[354,355] name[355,358] ([358,359] name[359,362] ([362,363] num[363,364] )[364,365] )[365,366] ;[366,367] end=368
```

## parses: tree

```
Program[0,368] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="let"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="hook"
  body[1]: VariableDeclaration[10,19] kind="let"
    declarations: VariableDeclarator[14,18]
      id: Identifier[14,18] name="late"
  body[2]: ExportNamedDeclaration[20,190]
    declaration: FunctionDeclaration[27,190]
      id: Identifier[36,41] name="sites"
      params: Identifier[42,47] name="value"
      body: BlockStatement[49,190]
        body[0]: IfStatement[52,74]
          test: Identifier[56,60] name="hook"
          consequent: ExpressionStatement[62,74]
            expression: CallExpression[62,73]
              callee: Identifier[62,66] name="hook"
              arguments: Identifier[67,72] name="value"
        body[1]: IfStatement[76,110]
          test: UnaryExpression[80,85] prefix operator="!"
            argument: Identifier[81,85] name="hook"
          consequent: ExpressionStatement[87,110]
            expression: CallExpression[87,109]
              callee: MemberExpression[87,98]
                object: Identifier[87,94] name="console"
                property: Identifier[95,98] name="log"
              arguments: Literal[99,108] value="no hook" raw="\"no hook\""
        body[2]: ExpressionStatement[112,188]
          expression: CallExpression[112,187]
            callee: MemberExpression[112,123]
              object: Identifier[112,119] name="console"
              property: Identifier[120,123] name="log"
            arguments[0]: ConditionalExpression[124,150]
              test: Identifier[124,128] name="hook"
              consequent: CallExpression[131,142]
                callee: Identifier[131,135] name="hook"
                arguments: Identifier[136,141] name="value"
              alternate: Identifier[145,150] name="value"
            arguments[1]: LogicalExpression[152,171] operator="&&"
              left: Identifier[152,156] name="hook"
              right: CallExpression[160,171]
                callee: Identifier[160,164] name="hook"
                arguments: Identifier[165,170] name="value"
            arguments[2]: LogicalExpression[173,186] operator="||"
              left: Identifier[173,177] name="hook"
              right: Identifier[181,186] name="value"
  body[3]: ExportNamedDeclaration[191,238]
    declaration: FunctionDeclaration[198,238]
      id: Identifier[207,214] name="install"
      params: Identifier[215,219] name="next"
      body: BlockStatement[221,238]
        body: ExpressionStatement[224,236]
          expression: AssignmentExpression[224,235] operator="="
            left: Identifier[224,228] name="late"
            right: Identifier[231,235] name="next"
  body[4]: ExportNamedDeclaration[239,305]
    declaration: FunctionDeclaration[246,305]
      id: Identifier[255,258] name="run"
      params: Identifier[259,264] name="value"
      body: BlockStatement[266,305]
        body: ReturnStatement[269,303]
          argument: ConditionalExpression[276,302]
            test: Identifier[276,280] name="late"
            consequent: CallExpression[283,294]
              callee: Identifier[283,287] name="late"
              arguments: Identifier[288,293] name="value"
            alternate: Identifier[297,302] name="value"
  body[5]: ExpressionStatement[306,315]
    expression: CallExpression[306,314]
      callee: Identifier[306,311] name="sites"
      arguments: Literal[312,313] value=1 raw="1"
  body[6]: ExpressionStatement[316,346]
    expression: CallExpression[316,345]
      callee: Identifier[316,323] name="install"
      arguments: ArrowFunctionExpression[324,344] expression
        params: Identifier[325,330] name="value"
        body: BinaryExpression[335,344] operator="*"
          left: Identifier[335,340] name="value"
          right: Literal[343,344] value=2 raw="2"
  body[7]: ExpressionStatement[347,367]
    expression: CallExpression[347,366]
      callee: MemberExpression[347,358]
        object: Identifier[347,354] name="console"
        property: Identifier[355,358] name="log"
      arguments: CallExpression[359,365]
        callee: Identifier[359,362] name="run"
        arguments: Literal[363,364] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
let hook;
let late;
export function sites(value) {
  if (hook) hook(value);
  if (!hook) console.log("no hook");
  console.log(hook ? hook(value) : value, hook && hook(value), hook || value);
}
export function install(next) {
  late = next;
}
export function run(value) {
  return late ? late(value) : value;
}
sites(1);
install(value => value * 2);
console.log(run(2));
```

## prints {"mode":"minify"}: code

```
let hook;let late;export function sites(value){if(hook)hook(value);if(!hook)console.log("no hook");console.log(hook?hook(value):value,hook&&hook(value),hook||value)}export function install(next){late=next}export function run(value){return late?late(value):value}sites(1);install(value=>value*2);console.log(run(2));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
let hook,late;export function sites(value){hook&&hook(value),hook||console.log("no hook"),console.log(hook?hook(value):value,hook&&hook(value),hook||value)}export function install(next){late=next}export function run(value){return late?late(value):value}sites(1),install(value=>value*2),console.log(run(2));
```

## prints {"mode":"copy"}: code

```
let hook;
let late;
export function sites(value) {
	if (hook) hook(value);
	if (!hook) console.log("no hook");
	console.log(hook ? hook(value) : value, hook && hook(value), hook || value);
}
export function install(next) {
	late = next;
}
export function run(value) {
	return late ? late(value) : value;
}
sites(1);
install((value) => value * 2);
console.log(run(2));

```
