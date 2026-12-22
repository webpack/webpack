## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] if[8,10] ([10,11] name[11,12] ==/!=/===/!==[12,14] num[14,15] )[15,16] name[16,17] &&[17,19] name[19,20] ;[20,21] name[21,22] _=[22,24] num[24,25] ;[25,26] !/~[26,27] name[27,28] ;[28,29] name[29,30] ++/--[30,32] ;[32,33] name[33,34] =[34,35] num[35,36] ;[36,37] ([37,38] {[38,39] name[39,42] name[43,44] ([44,45] )[45,46] {[46,47] return[47,53] num[54,55] }[55,56] }[56,57] )[57,58] ;[58,59] class[59,64] name[65,66] {[66,67] name[67,68] ([68,69] name[69,70] )[70,71] {[71,72] }[72,73] }[73,74] import[74,80] *[81,82] name[83,85] name[86,87] name[88,92] string[93,96|94,95]="m" ;[96,97] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="a"
      init: Literal[6,7] value=1 raw="1"
  body[1]: IfStatement[8,21]
    test: BinaryExpression[11,15] operator="=="
      left: Identifier[11,12] name="a"
      right: Literal[14,15] value=2 raw="2"
    consequent: ExpressionStatement[16,21]
      expression: LogicalExpression[16,20] operator="&&"
        left: Identifier[16,17] name="b"
        right: Identifier[19,20] name="c"
  body[2]: ExpressionStatement[21,26]
    expression: AssignmentExpression[21,25] operator="+="
      left: Identifier[21,22] name="d"
      right: Literal[24,25] value=1 raw="1"
  body[3]: ExpressionStatement[26,29]
    expression: UnaryExpression[26,28] prefix operator="!"
      argument: Identifier[27,28] name="e"
  body[4]: ExpressionStatement[29,33]
    expression: UpdateExpression[29,32] operator="++"
      argument: Identifier[29,30] name="f"
  body[5]: ExpressionStatement[33,37]
    expression: AssignmentExpression[33,36] operator="="
      left: Identifier[33,34] name="g"
      right: Literal[35,36] value=0 raw="0"
  body[6]: ExpressionStatement[37,59]
    expression: ObjectExpression[38,57]
      properties: Property[39,56] kind="get"
        key: Identifier[43,44] name="h"
        value: FunctionExpression[44,56]
          body: BlockStatement[46,56]
            body: ReturnStatement[47,55]
              argument: Literal[54,55] value=1 raw="1"
  body[7]: ClassDeclaration[59,74]
    id: Identifier[65,66] name="I"
    body: ClassBody[66,74]
      body: MethodDefinition[67,73] kind="method"
        key: Identifier[67,68] name="j"
        value: FunctionExpression[68,73]
          params: Identifier[69,70] name="k"
          body: BlockStatement[71,73]
  body[8]: ImportDeclaration[74,97]
    specifiers: ImportNamespaceSpecifier[81,87]
      local: Identifier[86,87] name="l"
    source: Literal[93,96] value="m" raw="\"m\""
```

## prints {"mode":"beautify"}: code

```
let a = 1;
if (a == 2) b && c;
d += 1;
!e;
f++;
g = 0;
(
  {
    get h() {
      return 1;
    }
  }
);
class I {
  j(k) {}
}
import * as l from "m";
```

## prints {"mode":"minify"}: code

```
let a=1;if(a==2)b&&c;d+=1;!e;f++;g=0;({get h(){return 1}});class I{j(k){}}import*as l from"m";
```

## prints {"mode":"copy"}: code

```
let a=1;if(a==2)b&&c;d+=1;!e;f++;g=0;({get h(){return 1}});class I{j(k){}}import * as l from "m";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration","BinaryExpression","LogicalExpression","AssignmentExpression","UnaryExpression","UpdateExpression","Literal","Property","MethodDefinition","ImportDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"const"]},{"type":"BinaryExpression","do":"setText","args":[{"Part":"operator"},"!=="]},{"type":"LogicalExpression","do":"setText","args":[{"Part":"operator"},"??"]},{"type":"AssignmentExpression","source":"d+=1","do":"setText","args":[{"Part":"operator"},"**="]},{"type":"UnaryExpression","do":"setText","args":[{"Part":"operator"},"typeof"]},{"type":"UpdateExpression","do":"setText","args":[{"Part":"operator"},"--"]},{"type":"Literal","source":"0","do":"setText","args":[{"Part":"raw"},"0x10"]},{"type":"Property","do":"setText","args":[{"Part":"kind"},"init"]},{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"set"]},{"type":"ImportDeclaration","do":"setText","args":[{"Part":"phase"},"defer"]}]}}: code

```
const a=1;if(a!==2)b??c;d**=1;typeof e;f--;g=16;({h:function(){return 1}});class I{set j(k){}}import defer*as l from"m";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["VariableDeclaration","BinaryExpression","LogicalExpression","AssignmentExpression","UnaryExpression","UpdateExpression","Literal","Property","MethodDefinition","ImportDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"const"]},{"type":"BinaryExpression","do":"setText","args":[{"Part":"operator"},"!=="]},{"type":"LogicalExpression","do":"setText","args":[{"Part":"operator"},"??"]},{"type":"AssignmentExpression","source":"d+=1","do":"setText","args":[{"Part":"operator"},"**="]},{"type":"UnaryExpression","do":"setText","args":[{"Part":"operator"},"typeof"]},{"type":"UpdateExpression","do":"setText","args":[{"Part":"operator"},"--"]},{"type":"Literal","source":"0","do":"setText","args":[{"Part":"raw"},"0x10"]},{"type":"Property","do":"setText","args":[{"Part":"kind"},"init"]},{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"set"]},{"type":"ImportDeclaration","do":"setText","args":[{"Part":"phase"},"defer"]}]}}: visits

```
VariableDeclaration[0,8] !setText
Literal[6,7]
BinaryExpression[11,15] !setText
Literal[14,15]
LogicalExpression[16,20] !setText
AssignmentExpression[21,25] !setText
Literal[24,25]
UnaryExpression[26,28] !setText
UpdateExpression[29,32] !setText
AssignmentExpression[33,36]
Literal[35,36] !setText
Property[39,56] !setText
Literal[54,55]
MethodDefinition[67,73] !setText
ImportDeclaration[74,97] !setText
Literal[93,96]
```
