## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] name[16,21] .[21,22] name[22,31] [[31,32] name[32,38] .[38,39] name[39,47] ][47,48] ;[48,49] try[50,53] {[54,55] name[57,62] .[62,63] name[63,72] [[72,73] name[73,79] .[79,80] name[80,88] ][88,89] =[90,91] function[92,100] *[100,101] ([102,103] )[103,104] {[105,106] name[109,114] string[115,123|116,122]="custom" ;[123,124] }[126,127] ;[127,128] name[130,137] .[137,138] name[138,141] ([141,142] ([142,143] ([143,144] name[144,149] )[149,150] =>[151,153] name[154,159] )[159,160] ([160,161] ...[161,164] [[164,165] num[165,166] ][166,167] )[167,168] )[168,169] ;[169,170] }[171,172] finally[173,180] {[181,182] name[184,189] .[189,190] name[190,199] [[199,200] name[200,206] .[206,207] name[207,215] ][215,216] =[217,218] name[219,226] ;[226,227] }[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: VariableDeclaration[0,49] kind="const"
    declarations: VariableDeclarator[6,48]
      id: Identifier[6,13] name="iterate"
      init: MemberExpression[16,48] computed
        object: MemberExpression[16,31]
          object: Identifier[16,21] name="Array"
          property: Identifier[22,31] name="prototype"
        property: MemberExpression[32,47]
          object: Identifier[32,38] name="Symbol"
          property: Identifier[39,47] name="iterator"
  body[1]: TryStatement[50,229]
    block: BlockStatement[54,172]
      body[0]: ExpressionStatement[57,128]
        expression: AssignmentExpression[57,127] operator="="
          left: MemberExpression[57,89] computed
            object: MemberExpression[57,72]
              object: Identifier[57,62] name="Array"
              property: Identifier[63,72] name="prototype"
            property: MemberExpression[73,88]
              object: Identifier[73,79] name="Symbol"
              property: Identifier[80,88] name="iterator"
          right: FunctionExpression[92,127] generator
            body: BlockStatement[105,127]
              body: ExpressionStatement[109,124]
                expression: YieldExpression[109,123]
                  argument: Literal[115,123] value="custom" raw="\"custom\""
      body[1]: ExpressionStatement[130,170]
        expression: CallExpression[130,169]
          callee: MemberExpression[130,141]
            object: Identifier[130,137] name="console"
            property: Identifier[138,141] name="log"
          arguments: CallExpression[142,168]
            callee: ArrowFunctionExpression[143,159] expression
              params: Identifier[144,149] name="value"
              body: Identifier[154,159] name="value"
            arguments: SpreadElement[161,167]
              argument: ArrayExpression[164,167]
                elements: Literal[165,166] value=1 raw="1"
    finalizer: BlockStatement[181,229]
      body: ExpressionStatement[184,227]
        expression: AssignmentExpression[184,226] operator="="
          left: MemberExpression[184,216] computed
            object: MemberExpression[184,199]
              object: Identifier[184,189] name="Array"
              property: Identifier[190,199] name="prototype"
            property: MemberExpression[200,215]
              object: Identifier[200,206] name="Symbol"
              property: Identifier[207,215] name="iterator"
          right: Identifier[219,226] name="iterate"
```

## prints {"mode":"beautify"}: code

```
const iterate = Array.prototype[Symbol.iterator];
try {
  Array.prototype[Symbol.iterator] =
    function*() {
      yield "custom";
    };
  console.log((value => value)(...[1]));
} finally {
  Array.prototype[Symbol.iterator] = iterate;
}
```

## prints {"mode":"minify"}: code

```
const iterate=Array.prototype[Symbol.iterator];try{Array.prototype[Symbol.iterator]=function*(){yield"custom"};console.log((value=>value)(...[1]))}finally{Array.prototype[Symbol.iterator]=iterate}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
const iterate=Array.prototype[Symbol.iterator];try{Array.prototype[Symbol.iterator]=function*(){yield`custom`},console.log((value=>value)(...[1]))}finally{Array.prototype[Symbol.iterator]=iterate}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
const iterate=Array.prototype[Symbol.iterator];try{Array.prototype[Symbol.iterator]=function*(){yield`custom`},console.log((t=>t)(...[1]))}finally{Array.prototype[Symbol.iterator]=iterate}
```

## prints {"mode":"copy"}: code

```
const iterate = Array.prototype[Symbol.iterator];
try {
	Array.prototype[Symbol.iterator] = function* () {
		yield "custom";
	};
	console.log(((value) => value)(...[1]));
} finally {
	Array.prototype[Symbol.iterator] = iterate;
}

```
