## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,16] )[16,17] {[18,19] var[21,24] name[25,31] =[32,33] string[34,58|35,57]="phrase // with a quote" ;[58,59] ([61,62] name[62,68] ==/!=/===/!==[69,72] name[73,78] .[78,79] name[79,80] ||[81,83] string[84,96|85,95]="production" ==/!=/===/!==[97,100] string[101,114|102,113]="development" )[114,115] &&[116,118] name[119,126] .[126,127] name[127,130] ([130,131] string[131,140|132,139]="matched" )[140,141] ;[141,142] }[143,144] )[144,145] ([145,146] {[146,147] name[148,149] :[149,150] name[151,157] ([157,158] name[158,162] .[162,163] name[163,169] ([169,170] )[170,171] </>/<=/>=[172,173] num[174,175] )[175,176] }[177,178] )[178,179] ;[179,180] name[181,188] .[188,189] name[189,192] ([192,193] string[193,199|194,198]="done" )[199,200] ;[200,201] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
  body[0]: ExpressionStatement[0,180]
    expression: CallExpression[0,179]
      callee: FunctionExpression[1,144]
        params: Identifier[11,16] name="input"
        body: BlockStatement[18,144]
          body[0]: VariableDeclaration[21,59] kind="var"
            declarations: VariableDeclarator[25,58]
              id: Identifier[25,31] name="phrase"
              init: Literal[34,58] value="phrase // with a quote" raw="\"phrase // with a quote\""
          body[1]: ExpressionStatement[61,142]
            expression: LogicalExpression[61,141] operator="&&"
              left: LogicalExpression[62,114] operator="||"
                left: BinaryExpression[62,80] operator="==="
                  left: Identifier[62,68] name="phrase"
                  right: MemberExpression[73,80]
                    object: Identifier[73,78] name="input"
                    property: Identifier[79,80] name="v"
                right: BinaryExpression[84,114] operator="==="
                  left: Literal[84,96] value="production" raw="\"production\""
                  right: Literal[101,114] value="development" raw="\"development\""
              right: CallExpression[119,141]
                callee: MemberExpression[119,130]
                  object: Identifier[119,126] name="console"
                  property: Identifier[127,130] name="log"
                arguments: Literal[131,140] value="matched" raw="\"matched\""
      arguments: ObjectExpression[146,178]
        properties: Property[148,176] kind="init"
          key: Identifier[148,149] name="v"
          value: CallExpression[151,176]
            callee: Identifier[151,157] name="String"
            arguments: BinaryExpression[158,175] operator=">"
              left: CallExpression[158,171]
                callee: MemberExpression[158,169]
                  object: Identifier[158,162] name="Math"
                  property: Identifier[163,169] name="random"
              right: Literal[174,175] value=2 raw="2"
  body[1]: ExpressionStatement[181,201]
    expression: CallExpression[181,200]
      callee: MemberExpression[181,192]
        object: Identifier[181,188] name="console"
        property: Identifier[189,192] name="log"
      arguments: Literal[193,199] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
(
  function (input) {
    var phrase = "phrase // with a quote";
    (phrase === input.v || "production" === "development") &&
      console.log("matched");
  }
)({ v: String(Math.random() > 2) });
console.log("done");
```

## prints {"mode":"minify"}: code

```
(function(input){var phrase="phrase // with a quote";(phrase===input.v||"production"==="development")&&console.log("matched")})({v:String(Math.random()>2)});console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(o){o.v==="phrase // with a quote"&&console.log("matched")}({v:String(Math.random()>2)}),console.log("done");
```

## prints {"mode":"copy"}: code

```
(function (input) {
	var phrase = "phrase // with a quote";
	(phrase === input.v || "production" === "development") && console.log("matched");
})({ v: String(Math.random() > 2) });
console.log("done");

```
