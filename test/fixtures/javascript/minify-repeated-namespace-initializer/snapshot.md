## tokenizes: tokens

```
var[0,3] name[4,9] ;[9,10] ([11,12] function[12,20] ([21,22] name[22,28] )[28,29] {[30,31] name[33,39] .[39,40] name[40,41] =[42,43] num[44,45] ;[45,46] name[48,55] .[55,56] name[56,59] ([59,60] name[60,66] .[66,67] name[67,68] )[68,69] ;[69,70] }[71,72] )[72,73] ([73,74] name[74,79] ||[80,82] ([83,84] name[84,89] =[90,91] {[92,93] }[93,94] )[94,95] )[95,96] ;[96,97] ([98,99] name[99,104] ||[105,107] ([108,109] name[109,114] =[115,116] {[117,118] }[118,119] )[119,120] )[120,121] .[121,122] name[122,123] =[124,125] name[126,133] .[133,134] name[134,137] ([137,138] string[138,146|139,145]="second" )[146,147] ;[147,148] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="space"
  body[1]: ExpressionStatement[11,97]
    expression: CallExpression[11,96]
      callee: FunctionExpression[12,72]
        params: Identifier[22,28] name="record"
        body: BlockStatement[30,72]
          body[0]: ExpressionStatement[33,46]
            expression: AssignmentExpression[33,45] operator="="
              left: MemberExpression[33,41]
                object: Identifier[33,39] name="record"
                property: Identifier[40,41] name="x"
              right: Literal[44,45] value=1 raw="1"
          body[1]: ExpressionStatement[48,70]
            expression: CallExpression[48,69]
              callee: MemberExpression[48,59]
                object: Identifier[48,55] name="console"
                property: Identifier[56,59] name="log"
              arguments: MemberExpression[60,68]
                object: Identifier[60,66] name="record"
                property: Identifier[67,68] name="x"
      arguments: LogicalExpression[74,95] operator="||"
        left: Identifier[74,79] name="space"
        right: AssignmentExpression[84,94] operator="="
          left: Identifier[84,89] name="space"
          right: ObjectExpression[92,94]
  body[2]: ExpressionStatement[98,148]
    expression: AssignmentExpression[98,147] operator="="
      left: MemberExpression[98,123]
        object: LogicalExpression[99,120] operator="||"
          left: Identifier[99,104] name="space"
          right: AssignmentExpression[109,119] operator="="
            left: Identifier[109,114] name="space"
            right: ObjectExpression[117,119]
        property: Identifier[122,123] name="y"
      right: CallExpression[126,147]
        callee: MemberExpression[126,137]
          object: Identifier[126,133] name="console"
          property: Identifier[134,137] name="log"
        arguments: Literal[138,146] value="second" raw="\"second\""
```

## prints {"mode":"beautify"}: code

```
var space;
(
  function (record) {
    record.x = 1;
    console.log(record.x);
  }
)(space || (space = {}));
(space || (space = {})).y = console.log("second");
```

## prints {"mode":"minify"}: code

```
var space;(function(record){record.x=1;console.log(record.x)})(space||(space={}));(space||(space={})).y=console.log("second");
```

## prints {"mode":"minify","compress":{"toplevel":true,"module":true},"mangle":false}: code

```
var space;!function(record){record.x=1,console.log(record.x)}(space||(space={})),(space||(space={})).y=console.log("second");
```

## prints {"mode":"copy"}: code

```
var space;
(function (record) {
	record.x = 1;
	console.log(record.x);
})(space || (space = {}));
(space || (space = {})).y = console.log("second");

```
