## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] num[23,24] comment[26,36|28,36|26,28]// +/-[38,39] name[40,41] }[42,43] function[45,53] name[54,68] ([68,69] )[69,70] {[71,72] num[74,75] comment[77,87|79,87|77,79]// *[89,90] name[91,92] }[93,94] function[96,104] name[105,113] ([113,114] )[114,115] {[116,117] num[119,120] comment[122,132|124,132|122,124]// /[134,135] name[136,137] }[138,139] function[141,149] name[150,162] ([162,163] )[163,164] {[165,166] num[168,169] comment[171,181|173,181|171,173]// +/-[183,184] name[185,186] }[187,188] function[190,198] name[199,208] ([208,209] )[209,210] {[211,212] num[214,215] comment[217,227|219,227|217,219]// %[229,230] name[231,232] }[233,234] function[236,244] name[245,259] ([259,260] )[260,261] {[262,263] num[265,266] comment[268,278|270,278|268,270]// **[280,282] name[283,284] }[285,286] function[288,296] name[297,306] ([306,307] )[307,308] {[309,310] num[312,313] comment[315,325|317,325|315,317]// <</>>/>>>[327,329] name[330,331] }[332,333] function[335,343] name[344,354] ([354,355] )[355,356] {[357,358] num[360,361] comment[363,373|365,373|363,365]// <</>>/>>>[375,377] name[378,379] }[380,381] function[383,391] name[392,410] ([410,411] )[411,412] {[413,414] num[416,417] comment[419,429|421,429|419,421]// <</>>/>>>[431,434] name[435,436] }[437,438] function[440,448] name[449,459] ([459,460] )[460,461] {[462,463] num[465,466] comment[468,478|470,478|468,470]// &[480,481] name[482,483] }[484,485] function[487,495] name[496,505] ([505,506] )[506,507] {[508,509] num[511,512] comment[514,524|516,524|514,516]// |[526,527] name[528,529] }[530,531] function[533,541] name[542,552] ([552,553] )[553,554] {[555,556] num[558,559] comment[561,571|563,571|561,563]// ^[573,574] name[575,576] }[577,578] end=579
```

## parses: tree

```
Program[0,579] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,17] name="addition"
    body: BlockStatement[20,43]
      body: ExpressionStatement[23,41]
        expression: BinaryExpression[23,41] operator="+"
          left: Literal[23,24] value=0 raw="0"
          right: Identifier[40,41] name="x"
  body[1]: FunctionDeclaration[45,94]
    id: Identifier[54,68] name="multiplication"
    body: BlockStatement[71,94]
      body: ExpressionStatement[74,92]
        expression: BinaryExpression[74,92] operator="*"
          left: Literal[74,75] value=0 raw="0"
          right: Identifier[91,92] name="x"
  body[2]: FunctionDeclaration[96,139]
    id: Identifier[105,113] name="division"
    body: BlockStatement[116,139]
      body: ExpressionStatement[119,137]
        expression: BinaryExpression[119,137] operator="/"
          left: Literal[119,120] value=0 raw="0"
          right: Identifier[136,137] name="x"
  body[3]: FunctionDeclaration[141,188]
    id: Identifier[150,162] name="substraction"
    body: BlockStatement[165,188]
      body: ExpressionStatement[168,186]
        expression: BinaryExpression[168,186] operator="-"
          left: Literal[168,169] value=0 raw="0"
          right: Identifier[185,186] name="x"
  body[4]: FunctionDeclaration[190,234]
    id: Identifier[199,208] name="remainder"
    body: BlockStatement[211,234]
      body: ExpressionStatement[214,232]
        expression: BinaryExpression[214,232] operator="%"
          left: Literal[214,215] value=0 raw="0"
          right: Identifier[231,232] name="x"
  body[5]: FunctionDeclaration[236,286]
    id: Identifier[245,259] name="exponentiation"
    body: BlockStatement[262,286]
      body: ExpressionStatement[265,284]
        expression: BinaryExpression[265,284] operator="**"
          left: Literal[265,266] value=0 raw="0"
          right: Identifier[283,284] name="x"
  body[6]: FunctionDeclaration[288,333]
    id: Identifier[297,306] name="leftShift"
    body: BlockStatement[309,333]
      body: ExpressionStatement[312,331]
        expression: BinaryExpression[312,331] operator="<<"
          left: Literal[312,313] value=0 raw="0"
          right: Identifier[330,331] name="x"
  body[7]: FunctionDeclaration[335,381]
    id: Identifier[344,354] name="rightShift"
    body: BlockStatement[357,381]
      body: ExpressionStatement[360,379]
        expression: BinaryExpression[360,379] operator=">>"
          left: Literal[360,361] value=0 raw="0"
          right: Identifier[378,379] name="x"
  body[8]: FunctionDeclaration[383,438]
    id: Identifier[392,410] name="unsignedRightShift"
    body: BlockStatement[413,438]
      body: ExpressionStatement[416,436]
        expression: BinaryExpression[416,436] operator=">>>"
          left: Literal[416,417] value=0 raw="0"
          right: Identifier[435,436] name="x"
  body[9]: FunctionDeclaration[440,485]
    id: Identifier[449,459] name="bitwiseAnd"
    body: BlockStatement[462,485]
      body: ExpressionStatement[465,483]
        expression: BinaryExpression[465,483] operator="&"
          left: Literal[465,466] value=0 raw="0"
          right: Identifier[482,483] name="x"
  body[10]: FunctionDeclaration[487,531]
    id: Identifier[496,505] name="bitwiseOr"
    body: BlockStatement[508,531]
      body: ExpressionStatement[511,529]
        expression: BinaryExpression[511,529] operator="|"
          left: Literal[511,512] value=0 raw="0"
          right: Identifier[528,529] name="x"
  body[11]: FunctionDeclaration[533,578]
    id: Identifier[542,552] name="bitwiseXor"
    body: BlockStatement[555,578]
      body: ExpressionStatement[558,576]
        expression: BinaryExpression[558,576] operator="^"
          left: Literal[558,559] value=0 raw="0"
          right: Identifier[575,576] name="x"
```

## prints {"mode":"beautify"}: code

```
function addition() {
  0 + x;
}

function multiplication() {
  0 * x;
}

function division() {
  0 / x;
}

function substraction() {
  0 - x;
}

function remainder() {
  0 % x;
}

function exponentiation() {
  0 ** x;
}

function leftShift() {
  0 << x;
}

function rightShift() {
  0 >> x;
}

function unsignedRightShift() {
  0 >>> x;
}

function bitwiseAnd() {
  0 & x;
}

function bitwiseOr() {
  0 | x;
}

function bitwiseXor() {
  0 ^ x;
}
```

## prints {"mode":"minify"}: code

```
function addition(){0+x}function multiplication(){0*x}function division(){0/x}function substraction(){0-x}function remainder(){0%x}function exponentiation(){0**x}function leftShift(){0<<x}function rightShift(){0>>x}function unsignedRightShift(){0>>>x}function bitwiseAnd(){0&x}function bitwiseOr(){0|x}function bitwiseXor(){0^x}
```

## prints {"mode":"copy"}: code

```
function addition() {
	0
	// Comment
	+ x
}

function multiplication() {
	0
	// Comment
	* x
}

function division() {
	0
	// Comment
	/ x
}

function substraction() {
	0
	// Comment
	- x
}

function remainder() {
	0
	// Comment
	% x
}

function exponentiation() {
	0
	// Comment
	** x
}

function leftShift() {
	0
	// Comment
	<< x
}

function rightShift() {
	0
	// Comment
	>> x
}

function unsignedRightShift() {
	0
	// Comment
	>>> x
}

function bitwiseAnd() {
	0
	// Comment
	& x
}

function bitwiseOr() {
	0
	// Comment
	| x
}

function bitwiseXor() {
	0
	// Comment
	^ x
}

```
