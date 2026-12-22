## tokenizes: tokens

```
var[0,3] name[4,12] =[13,14] name[15,19] .[19,20] name[20,23] ;[23,24] try[25,28] {[29,30] name[32,38] .[38,39] name[39,53] ([53,54] name[54,58] ,[58,59] string[60,65|61,64]="max" ,[65,66] {[67,68] name[71,83] :[83,84] true[85,89] ,[89,90] name[93,96] :[96,97] function[98,106] ([107,108] )[108,109] {[110,111] name[115,122] .[122,123] name[123,126] ([126,127] string[127,142|128,141]="native getter" )[142,143] ;[143,144] return[148,154] function[155,163] ([164,165] )[165,166] {[167,168] name[173,180] .[180,181] name[181,184] ([184,185] string[185,198|186,197]="native call" )[198,199] ;[199,200] return[205,211] num[212,213] ;[213,214] }[218,219] ;[219,220] }[223,224] }[226,227] )[227,228] ;[228,229] name[231,238] .[238,239] name[239,242] ([242,243] +/-[243,244] name[244,248] .[248,249] name[249,252] ([252,253] )[253,254] )[254,255] ;[255,256] }[257,258] finally[259,266] {[267,268] name[270,276] .[276,277] name[277,291] ([291,292] name[292,296] ,[296,297] string[298,303|299,302]="max" ,[303,304] {[305,306] name[309,321] :[321,322] true[323,327] ,[327,328] name[331,339] :[339,340] true[341,345] ,[345,346] name[349,354] :[354,355] name[356,364] }[366,367] )[367,368] ;[368,369] }[370,371] end=372
```

## parses: tree

```
Program[0,372] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[4,23]
      id: Identifier[4,12] name="original"
      init: MemberExpression[15,23]
        object: Identifier[15,19] name="Math"
        property: Identifier[20,23] name="max"
  body[1]: TryStatement[25,371]
    block: BlockStatement[29,258]
      body[0]: ExpressionStatement[32,229]
        expression: CallExpression[32,228]
          callee: MemberExpression[32,53]
            object: Identifier[32,38] name="Object"
            property: Identifier[39,53] name="defineProperty"
          arguments[0]: Identifier[54,58] name="Math"
          arguments[1]: Literal[60,65] value="max" raw="\"max\""
          arguments[2]: ObjectExpression[67,227]
            properties[0]: Property[71,89] kind="init"
              key: Identifier[71,83] name="configurable"
              value: Literal[85,89] value=true raw="true"
            properties[1]: Property[93,224] kind="init"
              key: Identifier[93,96] name="get"
              value: FunctionExpression[98,224]
                body: BlockStatement[110,224]
                  body[0]: ExpressionStatement[115,144]
                    expression: CallExpression[115,143]
                      callee: MemberExpression[115,126]
                        object: Identifier[115,122] name="console"
                        property: Identifier[123,126] name="log"
                      arguments: Literal[127,142] value="native getter" raw="\"native getter\""
                  body[1]: ReturnStatement[148,220]
                    argument: FunctionExpression[155,219]
                      body: BlockStatement[167,219]
                        body[0]: ExpressionStatement[173,200]
                          expression: CallExpression[173,199]
                            callee: MemberExpression[173,184]
                              object: Identifier[173,180] name="console"
                              property: Identifier[181,184] name="log"
                            arguments: Literal[185,198] value="native call" raw="\"native call\""
                        body[1]: ReturnStatement[205,214]
                          argument: Literal[212,213] value=4 raw="4"
      body[1]: ExpressionStatement[231,256]
        expression: CallExpression[231,255]
          callee: MemberExpression[231,242]
            object: Identifier[231,238] name="console"
            property: Identifier[239,242] name="log"
          arguments: UnaryExpression[243,254] prefix operator="-"
            argument: CallExpression[244,254]
              callee: MemberExpression[244,252]
                object: Identifier[244,248] name="Math"
                property: Identifier[249,252] name="max"
    finalizer: BlockStatement[267,371]
      body: ExpressionStatement[270,369]
        expression: CallExpression[270,368]
          callee: MemberExpression[270,291]
            object: Identifier[270,276] name="Object"
            property: Identifier[277,291] name="defineProperty"
          arguments[0]: Identifier[292,296] name="Math"
          arguments[1]: Literal[298,303] value="max" raw="\"max\""
          arguments[2]: ObjectExpression[305,367]
            properties[0]: Property[309,327] kind="init"
              key: Identifier[309,321] name="configurable"
              value: Literal[323,327] value=true raw="true"
            properties[1]: Property[331,345] kind="init"
              key: Identifier[331,339] name="writable"
              value: Literal[341,345] value=true raw="true"
            properties[2]: Property[349,364] kind="init"
              key: Identifier[349,354] name="value"
              value: Identifier[356,364] name="original"
```

## prints {"mode":"beautify"}: code

```
var original = Math.max;
try {
  Object.defineProperty(
    Math,
    "max",
    {
      configurable: true,
      get: function () {
        console.log("native getter");
        return function () {
          console.log("native call");
          return 4;
        };
      },
    }
  );
  console.log(-Math.max());
} finally {
  Object.defineProperty(
    Math,
    "max",
    {
      configurable: true,
      writable: true,
      value: original,
    }
  );
}
```

## prints {"mode":"minify"}: code

```
var original=Math.max;try{Object.defineProperty(Math,"max",{configurable:true,get:function(){console.log("native getter");return function(){console.log("native call");return 4}}});console.log(-Math.max())}finally{Object.defineProperty(Math,"max",{configurable:true,writable:true,value:original})}
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{},"format":{"comments":"all"}}: code

```
var original=Math.max;try{Object.defineProperty(Math,"max",{configurable:!0,get:function(){return console.log("native getter"),function(){return console.log("native call"),4}}}),console.log(-Math.max())}finally{Object.defineProperty(Math,"max",{configurable:!0,writable:!0,value:original})}
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{"defaults":false},"format":{"comments":"all"}}: code

```
var original=Math.max;try{Object.defineProperty(Math,"max",{configurable:!0,get:function(){console.log("native getter");return function(){console.log("native call");return 4}}});console.log(-Math.max())}finally{Object.defineProperty(Math,"max",{configurable:!0,writable:!0,value:original})}
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":false,"format":{"comments":"all"}}: code

```
var original=Math.max;try{Object.defineProperty(Math,"max",{configurable:true,get:function(){console.log("native getter");return function(){console.log("native call");return 4}}});console.log(-Math.max())}finally{Object.defineProperty(Math,"max",{configurable:true,writable:true,value:original})}
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{},"format":{"comments":"all"}}: code

```
var original=Math.max;try{Object.defineProperty(Math,"max",{configurable:!0,get:function(){return console.log("native getter"),function(){return console.log("native call"),4}}}),console.log(-Math.max())}finally{Object.defineProperty(Math,"max",{configurable:!0,writable:!0,value:original})}
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{"defaults":false},"format":{"comments":"all"}}: code

```
var original=Math.max;try{Object.defineProperty(Math,"max",{configurable:!0,get:function(){console.log("native getter");return function(){console.log("native call");return 4}}});console.log(-Math.max())}finally{Object.defineProperty(Math,"max",{configurable:!0,writable:!0,value:original})}
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":false,"format":{"comments":"all"}}: code

```
var original=Math.max;try{Object.defineProperty(Math,"max",{configurable:true,get:function(){console.log("native getter");return function(){console.log("native call");return 4}}});console.log(-Math.max())}finally{Object.defineProperty(Math,"max",{configurable:true,writable:true,value:original})}
```

## prints {"mode":"copy"}: code

```
var original = Math.max;
try {
	Object.defineProperty(Math, "max", {
		configurable: true,
		get: function () {
			console.log("native getter");
			return function () {
				console.log("native call");
				return 4;
			};
		}
	});
	console.log(-Math.max());
} finally {
	Object.defineProperty(Math, "max", {
		configurable: true,
		writable: true,
		value: original
	});
}

```
