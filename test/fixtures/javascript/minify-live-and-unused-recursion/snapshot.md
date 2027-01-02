## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] function[28,36] name[37,40] ([40,41] name[41,42] )[42,43] {[44,45] return[48,54] name[55,56] ==/!=/===/!==[57,60] num[61,62] ?[63,64] false[65,70] :[71,72] name[73,77] ([77,78] name[78,79] +/-[80,81] num[82,83] )[83,84] ;[84,85] }[87,88] function[90,98] name[99,103] ([103,104] name[104,105] )[105,106] {[107,108] return[111,117] name[118,119] ==/!=/===/!==[120,123] num[124,125] ?[126,127] true[128,132] :[133,134] name[135,138] ([138,139] name[139,140] +/-[141,142] num[143,144] )[144,145] ;[145,146] }[148,149] function[151,159] name[160,167] ([167,168] )[168,169] {[170,171] return[174,180] name[181,188] ([188,189] )[189,190] ;[190,191] }[193,194] function[196,204] name[205,212] ([212,213] )[213,214] {[215,216] return[219,225] name[226,233] ([233,234] )[234,235] ;[235,236] }[238,239] return[241,247] [[248,249] name[249,253] ([253,254] name[254,259] )[259,260] ,[260,261] name[262,265] ([265,266] name[266,271] )[271,272] ][272,273] ;[273,274] }[275,276] name[277,284] .[284,285] name[285,288] ([288,289] name[289,297] ([297,298] num[298,299] )[299,300] ,[300,301] name[302,310] ([310,311] num[311,312] )[312,313] )[313,314] ;[314,315] end=316
```

## parses: tree

```
Program[0,316] sourceType="module"
  body[0]: FunctionDeclaration[0,276]
    id: Identifier[9,17] name="classify"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,276]
      body[0]: FunctionDeclaration[28,88]
        id: Identifier[37,40] name="odd"
        params: Identifier[41,42] name="n"
        body: BlockStatement[44,88]
          body: ReturnStatement[48,85]
            argument: ConditionalExpression[55,84]
              test: BinaryExpression[55,62] operator="==="
                left: Identifier[55,56] name="n"
                right: Literal[61,62] value=0 raw="0"
              consequent: Literal[65,70] value=false raw="false"
              alternate: CallExpression[73,84]
                callee: Identifier[73,77] name="even"
                arguments: BinaryExpression[78,83] operator="-"
                  left: Identifier[78,79] name="n"
                  right: Literal[82,83] value=1 raw="1"
      body[1]: FunctionDeclaration[90,149]
        id: Identifier[99,103] name="even"
        params: Identifier[104,105] name="n"
        body: BlockStatement[107,149]
          body: ReturnStatement[111,146]
            argument: ConditionalExpression[118,145]
              test: BinaryExpression[118,125] operator="==="
                left: Identifier[118,119] name="n"
                right: Literal[124,125] value=0 raw="0"
              consequent: Literal[128,132] value=true raw="true"
              alternate: CallExpression[135,145]
                callee: Identifier[135,138] name="odd"
                arguments: BinaryExpression[139,144] operator="-"
                  left: Identifier[139,140] name="n"
                  right: Literal[143,144] value=1 raw="1"
      body[2]: FunctionDeclaration[151,194]
        id: Identifier[160,167] name="unusedA"
        body: BlockStatement[170,194]
          body: ReturnStatement[174,191]
            argument: CallExpression[181,190]
              callee: Identifier[181,188] name="unusedB"
      body[3]: FunctionDeclaration[196,239]
        id: Identifier[205,212] name="unusedB"
        body: BlockStatement[215,239]
          body: ReturnStatement[219,236]
            argument: CallExpression[226,235]
              callee: Identifier[226,233] name="unusedA"
      body[4]: ReturnStatement[241,274]
        argument: ArrayExpression[248,273]
          elements[0]: CallExpression[249,260]
            callee: Identifier[249,253] name="even"
            arguments: Identifier[254,259] name="value"
          elements[1]: CallExpression[262,272]
            callee: Identifier[262,265] name="odd"
            arguments: Identifier[266,271] name="value"
  body[1]: ExpressionStatement[277,315]
    expression: CallExpression[277,314]
      callee: MemberExpression[277,288]
        object: Identifier[277,284] name="console"
        property: Identifier[285,288] name="log"
      arguments[0]: CallExpression[289,300]
        callee: Identifier[289,297] name="classify"
        arguments: Literal[298,299] value=4 raw="4"
      arguments[1]: CallExpression[302,313]
        callee: Identifier[302,310] name="classify"
        arguments: Literal[311,312] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function classify(value) {
  function odd(n) {
    return n === 0 ? false : even(n - 1);
  }
  function even(n) {
    return n === 0 ? true : odd(n - 1);
  }
  function unusedA() {
    return unusedB();
  }
  function unusedB() {
    return unusedA();
  }
  return [even(value), odd(value)];
}
console.log(classify(4), classify(3));
```

## prints {"mode":"minify"}: code

```
function classify(value){function odd(n){return n===0?false:even(n-1)}function even(n){return n===0?true:odd(n-1)}function unusedA(){return unusedB()}function unusedB(){return unusedA()}return[even(value),odd(value)]}console.log(classify(4),classify(3));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function classify(n){function u(n){return n!==0&&e(n-1)}function e(n){return n===0||u(n-1)}return[e(n),u(n)]}console.log(classify(4),classify(3));
```

## prints {"mode":"copy"}: code

```
function classify(value) {
	function odd(n) {
		return n === 0 ? false : even(n - 1);
	}
	function even(n) {
		return n === 0 ? true : odd(n - 1);
	}
	function unusedA() {
		return unusedB();
	}
	function unusedB() {
		return unusedA();
	}
	return [even(value), odd(value)];
}
console.log(classify(4), classify(3));

```
