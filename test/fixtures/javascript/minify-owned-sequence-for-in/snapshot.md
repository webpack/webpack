## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] var[19,22] name[23,24] =[25,26] ([27,28] name[28,35] .[35,36] name[36,39] ([39,40] string[40,48|41,47]="prefix" )[48,49] ,[49,50] num[51,52] )[52,53] ;[53,54] for[56,59] ([60,61] var[61,64] name[65,66] in[67,69] name[70,71] ||[72,74] {[75,76] }[76,77] )[77,78] name[79,86] .[86,87] name[87,90] ([90,91] name[91,92] )[92,93] ;[93,94] }[95,96] name[97,101] ([101,102] )[102,103] ;[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: FunctionDeclaration[0,96]
    id: Identifier[9,13] name="keep"
    body: BlockStatement[16,96]
      body[0]: VariableDeclaration[19,54] kind="var"
        declarations: VariableDeclarator[23,53]
          id: Identifier[23,24] name="v"
          init: SequenceExpression[28,52]
            expressions[0]: CallExpression[28,49]
              callee: MemberExpression[28,39]
                object: Identifier[28,35] name="console"
                property: Identifier[36,39] name="log"
              arguments: Literal[40,48] value="prefix" raw="\"prefix\""
            expressions[1]: Literal[51,52] value=7 raw="7"
      body[1]: ForInStatement[56,94]
        left: VariableDeclaration[61,66] kind="var"
          declarations: VariableDeclarator[65,66]
            id: Identifier[65,66] name="k"
        right: LogicalExpression[70,77] operator="||"
          left: Identifier[70,71] name="v"
          right: ObjectExpression[75,77]
        body: ExpressionStatement[79,94]
          expression: CallExpression[79,93]
            callee: MemberExpression[79,90]
              object: Identifier[79,86] name="console"
              property: Identifier[87,90] name="log"
            arguments: Identifier[91,92] name="k"
  body[1]: ExpressionStatement[97,104]
    expression: CallExpression[97,103]
      callee: Identifier[97,101] name="keep"
```

## prints {"mode":"beautify"}: code

```
function keep() {
  var v = (console.log("prefix"), 7);
  for (var k in v || {}) console.log(k);
}
keep();
```

## prints {"mode":"minify"}: code

```
function keep(){var v=(console.log("prefix"),7);for(var k in v||{})console.log(k)}keep();
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false},"mangle":false}: code

```
function keep(){for(var k in console.log("prefix"),7)console.log(k)}keep();
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false},"mangle":true}: code

```
function keep(){for(var o in console.log("prefix"),7)console.log(o)}keep();
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false},"mangle":false}: code

```
for(var k in console.log("prefix"),7)console.log(k);
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false},"mangle":true}: code

```
for(var o in console.log("prefix"),7)console.log(o);
```

## prints {"mode":"copy"}: code

```
function keep() {
	var v = (console.log("prefix"), 7);
	for (var k in v || {}) console.log(k);
}
keep();

```
