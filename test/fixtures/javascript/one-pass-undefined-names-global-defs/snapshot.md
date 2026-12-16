## tokenizes: tokens

```
comment[0,73|2,73|0,2]// function[74,82] name[83,89] ([89,90] )[90,91] {[92,93] var[95,98] name[99,108] ;[108,109] name[111,118] .[118,119] name[119,122] ([122,123] name[123,132] +/-[133,134] num[135,136] )[136,137] ;[137,138] }[139,140] name[141,147] ([147,148] )[148,149] ;[149,150] name[151,158] .[158,159] name[159,162] ([162,163] name[163,172] )[172,173] ;[173,174] comment[175,244|177,244|175,177]// ([245,246] function[246,254] ([255,256] name[256,263] )[263,264] {[265,266] name[268,275] .[275,276] name[276,279] ([279,280] name[280,287] ==/!=/===/!==[288,291] name[292,301] ,[301,302] name[303,312] ==/!=/===/!==[313,316] num[317,318] )[318,319] ;[319,320] }[321,322] )[322,323] ([323,324] )[324,325] ;[325,326] end=327
```

## parses: tree

```
Program[0,327] sourceType="module"
  body[0]: FunctionDeclaration[74,140]
    id: Identifier[83,89] name="sample"
    body: BlockStatement[92,140]
      body[0]: VariableDeclaration[95,109] kind="var"
        declarations: VariableDeclarator[99,108]
          id: Identifier[99,108] name="undefined"
      body[1]: ExpressionStatement[111,138]
        expression: CallExpression[111,137]
          callee: MemberExpression[111,122]
            object: Identifier[111,118] name="console"
            property: Identifier[119,122] name="log"
          arguments: BinaryExpression[123,136] operator="+"
            left: Identifier[123,132] name="undefined"
            right: Literal[135,136] value=1 raw="1"
  body[1]: ExpressionStatement[141,150]
    expression: CallExpression[141,149]
      callee: Identifier[141,147] name="sample"
  body[2]: ExpressionStatement[151,174]
    expression: CallExpression[151,173]
      callee: MemberExpression[151,162]
        object: Identifier[151,158] name="console"
        property: Identifier[159,162] name="log"
      arguments: Identifier[163,172] name="undefined"
  body[3]: ExpressionStatement[245,326]
    expression: CallExpression[245,325]
      callee: FunctionExpression[246,322]
        params: Identifier[256,263] name="missing"
        body: BlockStatement[265,322]
          body: ExpressionStatement[268,320]
            expression: CallExpression[268,319]
              callee: MemberExpression[268,279]
                object: Identifier[268,275] name="console"
                property: Identifier[276,279] name="log"
              arguments[0]: BinaryExpression[280,301] operator="==="
                left: Identifier[280,287] name="missing"
                right: Identifier[292,301] name="undefined"
              arguments[1]: BinaryExpression[303,318] operator="==="
                left: Identifier[303,312] name="undefined"
                right: Literal[317,318] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
function sample() {
  var undefined;
  console.log(undefined + 1);
}
sample();
console.log(undefined);
(
  function (missing) {
    console.log(missing === undefined, undefined === 7);
  }
)();
```

## prints {"mode":"minify"}: code

```
function sample(){var undefined;console.log(undefined+1)}sample();console.log(undefined);(function(missing){console.log(missing===undefined,undefined===7)})();
```

## prints {"mode":"minify","compress":{"global_defs":{"undefined":7}},"mangle":false}: code

```
function sample(){console.log(NaN)}sample(),console.log(7),console.log(!1,!0);
```

## prints {"mode":"minify","compress":{"global_defs":{"undefined":7},"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log(NaN),console.log(7),console.log(!1,!0);
```

## prints {"mode":"copy"}: code

```
// `global_defs` sets the global `undefined`, never a local of that name.
function sample() {
	var undefined;
	console.log(undefined + 1);
}
sample();
console.log(undefined);
// A comparison reads the global as the value `global_defs` gives it.
(function (missing) {
	console.log(missing === undefined, undefined === 7);
})();

```
