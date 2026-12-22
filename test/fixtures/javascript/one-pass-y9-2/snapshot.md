## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] string[28,31|29,30]="x" )[31,32] ;[32,33] }[34,35] function[36,44] name[45,46] ([46,47] )[47,48] {[49,50] name[52,59] .[59,60] name[60,63] ([63,64] string[64,67|65,66]="y" )[67,68] ;[68,69] }[70,71] function[72,80] name[81,87] ([87,88] name[88,89] ,[89,90] name[91,92] ,[92,93] name[94,95] )[95,96] {[97,98] if[100,102] ([103,104] name[104,105] )[105,106] {[107,108] if[111,113] ([114,115] name[115,116] )[116,117] {[118,119] name[123,124] ([124,125] )[125,126] ;[126,127] }[130,131] else[132,136] if[137,139] ([140,141] name[141,142] )[142,143] {[144,145] name[149,150] ([150,151] )[151,152] ;[152,153] }[156,157] else[158,162] {[163,164] name[168,169] ([169,170] )[170,171] ;[171,172] }[175,176] }[178,179] else[180,184] {[185,186] name[189,190] ([190,191] )[191,192] ;[192,193] }[195,196] }[197,198] name[199,205] ([205,206] num[206,207] ,[207,208] num[209,210] ,[210,211] num[212,213] )[213,214] ;[214,215] name[216,222] ([222,223] num[223,224] ,[224,225] num[226,227] ,[227,228] num[229,230] )[230,231] ;[231,232] if[233,235] ([236,237] name[237,243] .[243,244] name[244,250] )[250,251] {[252,253] name[255,256] ([256,257] )[257,258] ;[258,259] }[260,261] else[262,266] if[267,269] ([270,271] name[271,277] )[277,278] {[279,280] name[282,283] ([283,284] )[284,285] ;[285,286] }[287,288] else[289,293] {[294,295] name[297,298] ([298,299] )[299,300] ;[300,301] }[302,303] end=304
```

## parses: tree

```
Program[0,304] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="x"
    body: BlockStatement[13,35]
      body: ExpressionStatement[16,33]
        expression: CallExpression[16,32]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments: Literal[28,31] value="x" raw="\"x\""
  body[1]: FunctionDeclaration[36,71]
    id: Identifier[45,46] name="y"
    body: BlockStatement[49,71]
      body: ExpressionStatement[52,69]
        expression: CallExpression[52,68]
          callee: MemberExpression[52,63]
            object: Identifier[52,59] name="console"
            property: Identifier[60,63] name="log"
          arguments: Literal[64,67] value="y" raw="\"y\""
  body[2]: FunctionDeclaration[72,198]
    id: Identifier[81,87] name="nested"
    params[0]: Identifier[88,89] name="a"
    params[1]: Identifier[91,92] name="b"
    params[2]: Identifier[94,95] name="c"
    body: BlockStatement[97,198]
      body: IfStatement[100,196]
        test: Identifier[104,105] name="a"
        consequent: BlockStatement[107,179]
          body: IfStatement[111,176]
            test: Identifier[115,116] name="b"
            consequent: BlockStatement[118,131]
              body: ExpressionStatement[123,127]
                expression: CallExpression[123,126]
                  callee: Identifier[123,124] name="x"
            alternate: IfStatement[137,176]
              test: Identifier[141,142] name="c"
              consequent: BlockStatement[144,157]
                body: ExpressionStatement[149,153]
                  expression: CallExpression[149,152]
                    callee: Identifier[149,150] name="x"
              alternate: BlockStatement[163,176]
                body: ExpressionStatement[168,172]
                  expression: CallExpression[168,171]
                    callee: Identifier[168,169] name="y"
        alternate: BlockStatement[185,196]
          body: ExpressionStatement[189,193]
            expression: CallExpression[189,192]
              callee: Identifier[189,190] name="y"
  body[3]: ExpressionStatement[199,215]
    expression: CallExpression[199,214]
      callee: Identifier[199,205] name="nested"
      arguments[0]: Literal[206,207] value=1 raw="1"
      arguments[1]: Literal[209,210] value=0 raw="0"
      arguments[2]: Literal[212,213] value=1 raw="1"
  body[4]: ExpressionStatement[216,232]
    expression: CallExpression[216,231]
      callee: Identifier[216,222] name="nested"
      arguments[0]: Literal[223,224] value=0 raw="0"
      arguments[1]: Literal[226,227] value=1 raw="1"
      arguments[2]: Literal[229,230] value=1 raw="1"
  body[5]: IfStatement[233,303]
    test: MemberExpression[237,250]
      object: Identifier[237,243] name="nested"
      property: Identifier[244,250] name="length"
    consequent: BlockStatement[252,261]
      body: ExpressionStatement[255,259]
        expression: CallExpression[255,258]
          callee: Identifier[255,256] name="x"
    alternate: IfStatement[267,303]
      test: Identifier[271,277] name="nested"
      consequent: BlockStatement[279,288]
        body: ExpressionStatement[282,286]
          expression: CallExpression[282,285]
            callee: Identifier[282,283] name="x"
      alternate: BlockStatement[294,303]
        body: ExpressionStatement[297,301]
          expression: CallExpression[297,300]
            callee: Identifier[297,298] name="y"
```

## prints {"mode":"beautify"}: code

```
function x() {
  console.log("x");
}
function y() {
  console.log("y");
}
function nested(a, b, c) {
  if (a) {
    if (b) {
      x();
    } else if (c) {
      x();
    } else {
      y();
    }
  } else {
    y();
  }
}
nested(1, 0, 1);
nested(0, 1, 1);
if (nested.length) {
  x();
} else if (nested) {
  x();
} else {
  y();
}
```

## prints {"mode":"minify"}: code

```
function x(){console.log("x")}function y(){console.log("y")}function nested(a,b,c){if(a){if(b){x()}else if(c){x()}else{y()}}else{y()}}nested(1,0,1);nested(0,1,1);if(nested.length){x()}else if(nested){x()}else{y()}
```

## prints {"mode":"copy"}: code

```
function x() {
	console.log("x");
}
function y() {
	console.log("y");
}
function nested(a, b, c) {
	if (a) {
		if (b) {
			x();
		} else if (c) {
			x();
		} else {
			y();
		}
	} else {
		y();
	}
}
nested(1, 0, 1);
nested(0, 1, 1);
if (nested.length) {
	x();
} else if (nested) {
	x();
} else {
	y();
}

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function x(){console.log("x")}function y(){console.log("y")}function nested(a,b,c){a&&(b||c)?x():y()}nested(1,0,1),nested(0,1,1),3||nested?x():y();
```
