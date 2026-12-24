## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,27] =[28,29] num[30,31] ;[31,32] var[34,37] name[38,43] =[44,45] name[46,51] ;[51,52] name[54,59] ;[59,60] name[62,66] ([66,67] name[67,72] )[72,73] ;[73,74] name[76,81] =[82,83] name[84,88] ([88,89] )[89,90] ;[90,91] name[93,97] ([97,98] name[98,103] )[103,104] ;[104,105] name[107,111] ([111,112] name[112,117] )[117,118] ;[118,119] var[121,124] name[125,130] =[131,132] num[133,134] ;[134,135] name[137,141] ([141,142] name[142,147] )[147,148] ;[148,149] }[150,151] name[152,155] ([155,156] )[156,157] ;[157,158] name[159,162] ([162,163] )[163,164] ;[164,165] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
  body[0]: FunctionDeclaration[0,151]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,151]
      body[0]: VariableDeclaration[18,32] kind="var"
        declarations: VariableDeclarator[22,31]
          id: Identifier[22,27] name="value"
          init: Literal[30,31] value=1 raw="1"
      body[1]: VariableDeclaration[34,52] kind="var"
        declarations: VariableDeclarator[38,51]
          id: Identifier[38,43] name="alias"
          init: Identifier[46,51] name="value"
      body[2]: ExpressionStatement[54,60]
        expression: Identifier[54,59] name="TAKEN"
      body[3]: ExpressionStatement[62,74]
        expression: CallExpression[62,73]
          callee: Identifier[62,66] name="mark"
          arguments: Identifier[67,72] name="alias"
      body[4]: ExpressionStatement[76,91]
        expression: AssignmentExpression[76,90] operator="="
          left: Identifier[76,81] name="value"
          right: CallExpression[84,90]
            callee: Identifier[84,88] name="next"
      body[5]: ExpressionStatement[93,105]
        expression: CallExpression[93,104]
          callee: Identifier[93,97] name="mark"
          arguments: Identifier[98,103] name="value"
      body[6]: ExpressionStatement[107,119]
        expression: CallExpression[107,118]
          callee: Identifier[107,111] name="mark"
          arguments: Identifier[112,117] name="value"
      body[7]: VariableDeclaration[121,135] kind="var"
        declarations: VariableDeclarator[125,134]
          id: Identifier[125,130] name="other"
          init: Literal[133,134] value=3 raw="3"
      body[8]: ExpressionStatement[137,149]
        expression: CallExpression[137,148]
          callee: Identifier[137,141] name="mark"
          arguments: Identifier[142,147] name="other"
  body[1]: ExpressionStatement[152,158]
    expression: CallExpression[152,157]
      callee: Identifier[152,155] name="run"
  body[2]: ExpressionStatement[159,165]
    expression: CallExpression[159,164]
      callee: Identifier[159,162] name="run"
```

## prints {"mode":"beautify"}: code

```
function run() {
  var value = 1;
  var alias = value;
  TAKEN;
  mark(alias);
  value = next();
  mark(value);
  mark(value);
  var other = 3;
  mark(other);
}
run();
run();
```

## prints {"mode":"minify"}: code

```
function run(){var value=1;var alias=value;TAKEN;mark(alias);value=next();mark(value);mark(value);var other=3;mark(other)}run();run();
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true},"visit":{"types":["ExpressionStatement","Identifier"],"at":[{"type":"ExpressionStatement","source":"value = next","do":"remove"},{"type":"Identifier","name":"other","do":"setName","args":["renamed"]}]}}: code

```
function a(){var value=1,a=value;TAKEN,mark(a),mark(value),mark(value);var renamed=3;mark(renamed)}a();a();
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true},"visit":{"types":["ExpressionStatement","Identifier"],"at":[{"type":"ExpressionStatement","source":"value = next","do":"remove"},{"type":"Identifier","name":"other","do":"setName","args":["renamed"]}]}}: visits

```
Identifier[9,12]
/Identifier
Identifier[22,27]
/Identifier
Identifier[38,43]
/Identifier
Identifier[46,51]
/Identifier
ExpressionStatement[54,60]
Identifier[54,59]
/Identifier
/ExpressionStatement
ExpressionStatement[62,74]
Identifier[62,66]
/Identifier
Identifier[67,72]
/Identifier
/ExpressionStatement
ExpressionStatement[76,91] !remove
ExpressionStatement[93,105]
Identifier[93,97]
/Identifier
Identifier[98,103]
/Identifier
/ExpressionStatement
ExpressionStatement[107,119]
Identifier[107,111]
/Identifier
Identifier[112,117]
/Identifier
/ExpressionStatement
Identifier[125,130] !setName
/Identifier
ExpressionStatement[137,149]
Identifier[137,141]
/Identifier
Identifier[142,147] !setName
/Identifier
/ExpressionStatement
ExpressionStatement[152,158]
Identifier[152,155]
/Identifier
/ExpressionStatement
ExpressionStatement[159,165]
Identifier[159,162]
/Identifier
/ExpressionStatement
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"visit":{"types":["ExpressionStatement","Identifier"],"at":[{"type":"ExpressionStatement","source":"value = next","do":"remove"},{"type":"Identifier","name":"other","do":"setName","args":["renamed"]}]}}: code

```
function run(){var value=1,alias=value;TAKEN,mark(alias),mark(value),mark(value);var renamed=3;mark(renamed)}run();run();
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"visit":{"types":["ExpressionStatement","Identifier"],"at":[{"type":"ExpressionStatement","source":"value = next","do":"remove"},{"type":"Identifier","name":"other","do":"setName","args":["renamed"]}]}}: visits

```
Identifier[9,12]
/Identifier
Identifier[22,27]
/Identifier
Identifier[38,43]
/Identifier
Identifier[46,51]
/Identifier
ExpressionStatement[54,60]
Identifier[54,59]
/Identifier
/ExpressionStatement
ExpressionStatement[62,74]
Identifier[62,66]
/Identifier
Identifier[67,72]
/Identifier
/ExpressionStatement
ExpressionStatement[76,91] !remove
ExpressionStatement[93,105]
Identifier[93,97]
/Identifier
Identifier[98,103]
/Identifier
/ExpressionStatement
ExpressionStatement[107,119]
Identifier[107,111]
/Identifier
Identifier[112,117]
/Identifier
/ExpressionStatement
Identifier[125,130] !setName
/Identifier
ExpressionStatement[137,149]
Identifier[137,141]
/Identifier
Identifier[142,147] !setName
/Identifier
/ExpressionStatement
ExpressionStatement[152,158]
Identifier[152,155]
/Identifier
/ExpressionStatement
ExpressionStatement[159,165]
Identifier[159,162]
/Identifier
/ExpressionStatement
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true},"visit":{"types":["ExpressionStatement","VariableDeclaration"],"at":[{"type":"ExpressionStatement","source":"TAKEN","do":"replaceWith","args":["mark(alias);"]},{"type":"VariableDeclaration","source":"var other","do":"remove"}]}}: code

```
function a(){var a=1,alias=a;mark(alias),mark(alias),a=next(),mark(a),mark(a),mark(other)}a();a();
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":{"toplevel":true},"visit":{"types":["ExpressionStatement","VariableDeclaration"],"at":[{"type":"ExpressionStatement","source":"TAKEN","do":"replaceWith","args":["mark(alias);"]},{"type":"VariableDeclaration","source":"var other","do":"remove"}]}}: visits

```
VariableDeclaration[18,32]
/VariableDeclaration
ExpressionStatement[54,60] !replaceWith
ExpressionStatement[54,54]
/ExpressionStatement
ExpressionStatement[62,74]
/ExpressionStatement
ExpressionStatement[76,91]
/ExpressionStatement
ExpressionStatement[93,105]
/ExpressionStatement
ExpressionStatement[107,119]
/ExpressionStatement
VariableDeclaration[121,135] !remove
ExpressionStatement[137,149]
/ExpressionStatement
ExpressionStatement[152,158]
/ExpressionStatement
ExpressionStatement[159,165]
/ExpressionStatement
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"visit":{"types":["ExpressionStatement","VariableDeclaration"],"at":[{"type":"ExpressionStatement","source":"TAKEN","do":"replaceWith","args":["mark(alias);"]},{"type":"VariableDeclaration","source":"var other","do":"remove"}]}}: code

```
function run(){var value=1,alias=value;mark(alias),mark(alias),value=next(),mark(value),mark(value),mark(other)}run();run();
```

## prints {"mode":"minify","sourceType":"script","compress":{"toplevel":true},"mangle":false,"visit":{"types":["ExpressionStatement","VariableDeclaration"],"at":[{"type":"ExpressionStatement","source":"TAKEN","do":"replaceWith","args":["mark(alias);"]},{"type":"VariableDeclaration","source":"var other","do":"remove"}]}}: visits

```
VariableDeclaration[18,32]
/VariableDeclaration
ExpressionStatement[54,60] !replaceWith
ExpressionStatement[54,54]
/ExpressionStatement
ExpressionStatement[62,74]
/ExpressionStatement
ExpressionStatement[76,91]
/ExpressionStatement
ExpressionStatement[93,105]
/ExpressionStatement
ExpressionStatement[107,119]
/ExpressionStatement
VariableDeclaration[121,135] !remove
ExpressionStatement[137,149]
/ExpressionStatement
ExpressionStatement[152,158]
/ExpressionStatement
ExpressionStatement[159,165]
/ExpressionStatement
```

## prints {"mode":"copy"}: code

```
function run() {
	var value = 1;
	var alias = value;
	TAKEN;
	mark(alias);
	value = next();
	mark(value);
	mark(value);
	var other = 3;
	mark(other);
}
run();
run();

```
