## tokenizes: tokens

```
function[0,8] *[8,9] name[10,16] ([16,17] name[17,23] )[23,24] {[25,26] if[28,30] ([31,32] name[32,38] </>/<=/>=[39,40] num[41,42] )[42,43] {[44,45] name[48,53] num[54,55] ;[55,56] }[58,59] if[61,63] ([64,65] name[65,71] </>/<=/>=[72,73] num[74,75] )[75,76] {[77,78] name[81,86] num[87,88] ;[88,89] }[91,92] if[94,96] ([97,98] name[98,104] </>/<=/>=[105,106] num[107,108] )[108,109] {[110,111] name[114,119] *[119,120] [[121,122] num[122,123] ,[123,124] num[125,126] ][126,127] ;[127,128] }[130,131] }[132,133] name[134,141] .[141,142] name[142,145] ([145,146] [[146,147] ...[147,150] name[150,156] ([156,157] num[157,158] )[158,159] ][159,160] .[160,161] name[161,165] ([165,166] )[166,167] ,[167,168] [[169,170] ...[170,173] name[173,179] ([179,180] num[180,181] )[181,182] ][182,183] .[183,184] name[184,188] ([188,189] )[189,190] )[190,191] ;[191,192] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: FunctionDeclaration[0,133] generator
    id: Identifier[10,16] name="values"
    params: Identifier[17,23] name="length"
    body: BlockStatement[25,133]
      body[0]: IfStatement[28,59]
        test: BinaryExpression[32,42] operator=">"
          left: Identifier[32,38] name="length"
          right: Literal[41,42] value=0 raw="0"
        consequent: BlockStatement[44,59]
          body: ExpressionStatement[48,56]
            expression: YieldExpression[48,55]
              argument: Literal[54,55] value=0 raw="0"
      body[1]: IfStatement[61,92]
        test: BinaryExpression[65,75] operator=">"
          left: Identifier[65,71] name="length"
          right: Literal[74,75] value=1 raw="1"
        consequent: BlockStatement[77,92]
          body: ExpressionStatement[81,89]
            expression: YieldExpression[81,88]
              argument: Literal[87,88] value=1 raw="1"
      body[2]: IfStatement[94,131]
        test: BinaryExpression[98,108] operator=">"
          left: Identifier[98,104] name="length"
          right: Literal[107,108] value=2 raw="2"
        consequent: BlockStatement[110,131]
          body: ExpressionStatement[114,128]
            expression: YieldExpression[114,127] delegate
              argument: ArrayExpression[121,127]
                elements[0]: Literal[122,123] value=2 raw="2"
                elements[1]: Literal[125,126] value=3 raw="3"
  body[1]: ExpressionStatement[134,192]
    expression: CallExpression[134,191]
      callee: MemberExpression[134,145]
        object: Identifier[134,141] name="console"
        property: Identifier[142,145] name="log"
      arguments[0]: CallExpression[146,167]
        callee: MemberExpression[146,165]
          object: ArrayExpression[146,160]
            elements: SpreadElement[147,159]
              argument: CallExpression[150,159]
                callee: Identifier[150,156] name="values"
                arguments: Literal[157,158] value=1 raw="1"
          property: Identifier[161,165] name="join"
      arguments[1]: CallExpression[169,190]
        callee: MemberExpression[169,188]
          object: ArrayExpression[169,183]
            elements: SpreadElement[170,182]
              argument: CallExpression[173,182]
                callee: Identifier[173,179] name="values"
                arguments: Literal[180,181] value=3 raw="3"
          property: Identifier[184,188] name="join"
```

## prints {"mode":"beautify"}: code

```
function* values(length) {
  if (length > 0) {
    yield 0;
  }
  if (length > 1) {
    yield 1;
  }
  if (length > 2) {
    yield* [2, 3];
  }
}
console.log([...values(1)].join(), [...values(3)].join());
```

## prints {"mode":"minify"}: code

```
function*values(length){if(length>0){yield 0}if(length>1){yield 1}if(length>2){yield*[2,3]}}console.log([...values(1)].join(),[...values(3)].join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function*values(length){if(length>0)yield 0;if(length>1)yield 1;if(length>2)yield*[2,3]}console.log([...values(1)].join(),[...values(3)].join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function*values(length){if(length>0)yield 0;if(length>1)yield 1;if(length>2)yield*[2,3]}console.log([...values(1)].join(),[...values(3)].join());
```

## prints {"mode":"copy"}: code

```
function* values(length) {
	if (length > 0) {
		yield 0;
	}
	if (length > 1) {
		yield 1;
	}
	if (length > 2) {
		yield* [2, 3];
	}
}
console.log([...values(1)].join(), [...values(3)].join());

```
