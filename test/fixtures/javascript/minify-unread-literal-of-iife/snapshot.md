## tokenizes: tokens

```
[[0,1] {[3,4] num[7,8] :[8,9] ([10,11] function[11,19] ([20,21] )[21,22] {[23,24] name[28,35] .[35,36] name[36,39] ([39,40] string[40,48|41,47]="called" ,[48,49] typeof[50,56] name[57,67] )[67,68] ;[68,69] }[72,73] )[73,74] ([74,75] )[75,76] }[78,79] ][80,81] ;[81,82] [[83,84] ([86,87] function[87,95] ([96,97] )[97,98] {[99,100] name[103,110] .[110,111] name[111,114] ([114,115] string[115,122|116,121]="first" )[122,123] ;[123,124] }[126,127] )[127,128] ([128,129] )[129,130] ,[130,131] ([133,134] function[134,142] ([143,144] )[144,145] {[146,147] name[150,157] .[157,158] name[158,161] ([161,162] string[162,170|163,169]="second" )[170,171] ;[171,172] }[174,175] )[175,176] ([176,177] )[177,178] ][179,180] ;[180,181] end=182
```

## parses: tree

```
Program[0,182] sourceType="module"
  body[0]: ExpressionStatement[0,82]
    expression: ArrayExpression[0,81]
      elements: ObjectExpression[3,79]
        properties: Property[7,76] kind="init"
          key: Literal[7,8] value=3 raw="3"
          value: CallExpression[10,76]
            callee: FunctionExpression[11,73]
              body: BlockStatement[23,73]
                body: ExpressionStatement[28,69]
                  expression: CallExpression[28,68]
                    callee: MemberExpression[28,39]
                      object: Identifier[28,35] name="console"
                      property: Identifier[36,39] name="log"
                    arguments[0]: Literal[40,48] value="called" raw="\"called\""
                    arguments[1]: UnaryExpression[50,67] prefix operator="typeof"
                      argument: Identifier[57,67] name="globalThis"
  body[1]: ExpressionStatement[83,181]
    expression: ArrayExpression[83,180]
      elements[0]: CallExpression[86,130]
        callee: FunctionExpression[87,127]
          body: BlockStatement[99,127]
            body: ExpressionStatement[103,124]
              expression: CallExpression[103,123]
                callee: MemberExpression[103,114]
                  object: Identifier[103,110] name="console"
                  property: Identifier[111,114] name="log"
                arguments: Literal[115,122] value="first" raw="\"first\""
      elements[1]: CallExpression[133,178]
        callee: FunctionExpression[134,175]
          body: BlockStatement[146,175]
            body: ExpressionStatement[150,172]
              expression: CallExpression[150,171]
                callee: MemberExpression[150,161]
                  object: Identifier[150,157] name="console"
                  property: Identifier[158,161] name="log"
                arguments: Literal[162,170] value="second" raw="\"second\""
```

## prints {"mode":"beautify"}: code

```
[
  {
    3: function () {
      console.log("called", typeof globalThis);
    }(),
  }
];
[
  function () {
    console.log("first");
  }(),
  function () {
    console.log("second");
  }()
];
```

## prints {"mode":"minify"}: code

```
[{3:function(){console.log("called",typeof globalThis)}()}];[function(){console.log("first")}(),function(){console.log("second")}()];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("called",typeof globalThis),console.log("first"),console.log("second");
```

## prints {"mode":"copy"}: code

```
[
	{
		3: (function () {
			console.log("called", typeof globalThis);
		})()
	}
];
[
	(function () {
		console.log("first");
	})(),
	(function () {
		console.log("second");
	})()
];

```
