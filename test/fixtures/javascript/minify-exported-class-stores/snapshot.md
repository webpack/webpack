## tokenizes: tokens

```
comment[0,63|2,63|0,2]// export[64,70] class[71,76] name[77,84] {[85,86] }[86,87] name[88,95] .[95,96] name[96,107] =[108,109] string[110,119|111,118]="Several" ;[119,120] name[121,128] .[128,129] name[129,134] =[135,136] num[137,138] ;[138,139] export[140,146] class[147,152] name[153,156] {[157,158] }[158,159] name[160,163] .[163,164] name[164,175] =[176,177] string[178,183|179,182]="One" ;[183,184] comment[185,247|187,247|185,187]// class[248,253] name[254,259] {[260,261] }[261,262] name[263,268] .[268,269] name[269,280] =[281,282] string[283,290|284,289]="Local" ;[290,291] name[292,297] .[297,298] name[298,303] =[304,305] num[306,307] ;[307,308] name[309,316] .[316,317] name[317,320] ([320,321] string[321,329|322,328]="loaded" )[329,330] ;[330,331] end=332
```

## parses: tree

```
Program[0,332] sourceType="module"
  body[0]: ExportNamedDeclaration[64,87]
    declaration: ClassDeclaration[71,87]
      id: Identifier[77,84] name="Several"
      body: ClassBody[85,87]
  body[1]: ExpressionStatement[88,120]
    expression: AssignmentExpression[88,119] operator="="
      left: MemberExpression[88,107]
        object: Identifier[88,95] name="Several"
        property: Identifier[96,107] name="displayName"
      right: Literal[110,119] value="Several" raw="\"Several\""
  body[2]: ExpressionStatement[121,139]
    expression: AssignmentExpression[121,138] operator="="
      left: MemberExpression[121,134]
        object: Identifier[121,128] name="Several"
        property: Identifier[129,134] name="extra"
      right: Literal[137,138] value=2 raw="2"
  body[3]: ExportNamedDeclaration[140,159]
    declaration: ClassDeclaration[147,159]
      id: Identifier[153,156] name="One"
      body: ClassBody[157,159]
  body[4]: ExpressionStatement[160,184]
    expression: AssignmentExpression[160,183] operator="="
      left: MemberExpression[160,175]
        object: Identifier[160,163] name="One"
        property: Identifier[164,175] name="displayName"
      right: Literal[178,183] value="One" raw="\"One\""
  body[5]: ClassDeclaration[248,262]
    id: Identifier[254,259] name="Local"
    body: ClassBody[260,262]
  body[6]: ExpressionStatement[263,291]
    expression: AssignmentExpression[263,290] operator="="
      left: MemberExpression[263,280]
        object: Identifier[263,268] name="Local"
        property: Identifier[269,280] name="displayName"
      right: Literal[283,290] value="Local" raw="\"Local\""
  body[7]: ExpressionStatement[292,308]
    expression: AssignmentExpression[292,307] operator="="
      left: MemberExpression[292,303]
        object: Identifier[292,297] name="Local"
        property: Identifier[298,303] name="extra"
      right: Literal[306,307] value=1 raw="1"
  body[8]: ExpressionStatement[309,331]
    expression: CallExpression[309,330]
      callee: MemberExpression[309,320]
        object: Identifier[309,316] name="console"
        property: Identifier[317,320] name="log"
      arguments: Literal[321,329] value="loaded" raw="\"loaded\""
```

## prints {"mode":"beautify"}: code

```
export class Several {}
Several.displayName = "Several";
Several.extra = 2;
export class One {}
One.displayName = "One";
class Local {}
Local.displayName = "Local";
Local.extra = 1;
console.log("loaded");
```

## prints {"mode":"minify"}: code

```
export class Several{}Several.displayName="Several";Several.extra=2;export class One{}One.displayName="One";class Local{}Local.displayName="Local";Local.extra=1;console.log("loaded");
```

## prints {"mode":"minify","compress":{"module":true},"mangle":false,"module":true}: code

```
export class Several{}Several.displayName="Several",Several.extra=2;export class One{}One.displayName="One",console.log("loaded");
```

## prints {"mode":"copy"}: code

```
// An importer may read what a store on an exported class sets.
export class Several {}
Several.displayName = "Several";
Several.extra = 2;
export class One {}
One.displayName = "One";
// Nothing outside reads a class kept local, so its stores go.
class Local {}
Local.displayName = "Local";
Local.extra = 1;
console.log("loaded");

```
