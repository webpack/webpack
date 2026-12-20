## tokenizes: tokens

```
if[0,2] ([3,4] name[4,11] .[11,12] name[12,15] ([15,16] string[16,23|17,22]="outer" )[23,24] ==/!=/===/!==[25,28] name[29,38] )[38,39] {[40,41] name[43,50] .[50,51] name[51,54] ([54,55] string[55,63|56,62]="before" )[63,64] ;[64,65] if[67,69] ([70,71] !/~[71,72] function[72,80] ([81,82] )[82,83] {[84,85] name[88,95] .[95,96] name[96,99] ([99,100] string[100,106|101,105]="test" )[106,107] ;[107,108] }[110,111] ([111,112] )[112,113] )[113,114] name[115,122] .[122,123] name[123,126] ([126,127] string[127,134|128,133]="after" )[134,135] ;[135,136] }[137,138] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body: IfStatement[0,138]
    test: BinaryExpression[4,38] operator="==="
      left: CallExpression[4,24]
        callee: MemberExpression[4,15]
          object: Identifier[4,11] name="console"
          property: Identifier[12,15] name="log"
        arguments: Literal[16,23] value="outer" raw="\"outer\""
      right: Identifier[29,38] name="undefined"
    consequent: BlockStatement[40,138]
      body[0]: ExpressionStatement[43,65]
        expression: CallExpression[43,64]
          callee: MemberExpression[43,54]
            object: Identifier[43,50] name="console"
            property: Identifier[51,54] name="log"
          arguments: Literal[55,63] value="before" raw="\"before\""
      body[1]: IfStatement[67,136]
        test: UnaryExpression[71,113] prefix operator="!"
          argument: CallExpression[72,113]
            callee: FunctionExpression[72,111]
              body: BlockStatement[84,111]
                body: ExpressionStatement[88,108]
                  expression: CallExpression[88,107]
                    callee: MemberExpression[88,99]
                      object: Identifier[88,95] name="console"
                      property: Identifier[96,99] name="log"
                    arguments: Literal[100,106] value="test" raw="\"test\""
        consequent: ExpressionStatement[115,136]
          expression: CallExpression[115,135]
            callee: MemberExpression[115,126]
              object: Identifier[115,122] name="console"
              property: Identifier[123,126] name="log"
            arguments: Literal[127,134] value="after" raw="\"after\""
```

## prints {"mode":"beautify"}: code

```
if (console.log("outer") === undefined) {
  console.log("before");
  if (
    !function () {
      console.log("test");
    }()
  ) console.log("after");
}
```

## prints {"mode":"minify"}: code

```
if(console.log("outer")===undefined){console.log("before");if(!function(){console.log("test")}())console.log("after")}
```

## prints {"mode":"minify","compress":{"conditionals":false,"evaluate":false,"negate_iife":false,"reduce_vars":true,"sequences":false,"side_effects":false},"mangle":false}: code

```
if(console.log("outer")===void 0){console.log("before");if(!function(){console.log("test")}())console.log("after")}
```

## prints {"mode":"copy"}: code

```
if (console.log("outer") === undefined) {
	console.log("before");
	if (!function () {
		console.log("test");
	}()) console.log("after");
}

```
