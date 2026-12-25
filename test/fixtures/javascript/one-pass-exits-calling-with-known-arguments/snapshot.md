## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,154|79,154|77,79]// function[155,163] name[164,168] ([168,169] name[169,170] )[170,171] {[172,173] if[175,177] ([178,179] name[179,180] )[180,181] {[182,183] return[186,192] name[193,197] ([197,198] num[198,199] )[199,200] ;[200,201] var[204,207] name[208,213] =[214,215] name[216,223] ([223,224] num[224,225] )[225,226] ;[226,227] }[229,230] else[231,235] {[236,237] return[240,246] name[247,251] ([251,252] num[252,253] )[253,254] ;[254,255] }[257,258] function[260,268] name[269,273] ([273,274] name[274,275] )[275,276] {[277,278] return[281,287] num[288,289] +/-[290,291] name[292,293] ;[293,294] }[296,297] }[298,299] function[300,308] name[309,313] ([313,314] name[314,315] )[315,316] {[317,318] if[320,322] ([323,324] name[324,325] )[325,326] {[327,328] return[331,337] name[338,342] ([342,343] num[343,344] )[344,345] ;[345,346] var[349,352] name[353,358] =[359,360] name[361,368] ([368,369] num[369,370] )[370,371] ;[371,372] }[374,375] else[376,380] {[381,382] return[385,391] name[392,396] ([396,397] num[397,398] )[398,399] ;[399,400] }[402,403] function[405,413] name[414,418] ([418,419] name[419,420] )[420,421] {[422,423] return[426,432] num[433,434] +/-[435,436] name[437,438] ;[438,439] }[441,442] }[443,444] name[445,452] .[452,453] name[453,456] ([456,457] name[457,461] ([461,462] num[462,463] )[463,464] ,[464,465] name[466,470] ([470,471] num[471,472] )[472,473] ,[473,474] name[475,479] ([479,480] num[480,481] )[481,482] ,[482,483] name[484,488] ([488,489] num[489,490] )[490,491] )[491,492] ;[492,493] end=494
```

## parses: tree

```
Program[0,494] sourceType="module"
  body[0]: FunctionDeclaration[155,299]
    id: Identifier[164,168] name="pick"
    params: Identifier[169,170] name="x"
    body: BlockStatement[172,299]
      body[0]: IfStatement[175,258]
        test: Identifier[179,180] name="x"
        consequent: BlockStatement[182,230]
          body[0]: ReturnStatement[186,201]
            argument: CallExpression[193,200]
              callee: Identifier[193,197] name="less"
              arguments: Literal[198,199] value=1 raw="1"
          body[1]: VariableDeclaration[204,227] kind="var"
            declarations: VariableDeclarator[208,226]
              id: Identifier[208,213] name="never"
              init: CallExpression[216,226]
                callee: Identifier[216,223] name="missing"
                arguments: Literal[224,225] value=1 raw="1"
        alternate: BlockStatement[236,258]
          body: ReturnStatement[240,255]
            argument: CallExpression[247,254]
              callee: Identifier[247,251] name="less"
              arguments: Literal[252,253] value=2 raw="2"
      body[1]: FunctionDeclaration[260,297]
        id: Identifier[269,273] name="less"
        params: Identifier[274,275] name="x"
        body: BlockStatement[277,297]
          body: ReturnStatement[281,294]
            argument: BinaryExpression[288,293] operator="-"
              left: Literal[288,289] value=7 raw="7"
              right: Identifier[292,293] name="x"
  body[1]: FunctionDeclaration[300,444]
    id: Identifier[309,313] name="same"
    params: Identifier[314,315] name="x"
    body: BlockStatement[317,444]
      body[0]: IfStatement[320,403]
        test: Identifier[324,325] name="x"
        consequent: BlockStatement[327,375]
          body[0]: ReturnStatement[331,346]
            argument: CallExpression[338,345]
              callee: Identifier[338,342] name="less"
              arguments: Literal[343,344] value=3 raw="3"
          body[1]: VariableDeclaration[349,372] kind="var"
            declarations: VariableDeclarator[353,371]
              id: Identifier[353,358] name="never"
              init: CallExpression[361,371]
                callee: Identifier[361,368] name="missing"
                arguments: Literal[369,370] value=1 raw="1"
        alternate: BlockStatement[381,403]
          body: ReturnStatement[385,400]
            argument: CallExpression[392,399]
              callee: Identifier[392,396] name="less"
              arguments: Literal[397,398] value=3 raw="3"
      body[1]: FunctionDeclaration[405,442]
        id: Identifier[414,418] name="less"
        params: Identifier[419,420] name="x"
        body: BlockStatement[422,442]
          body: ReturnStatement[426,439]
            argument: BinaryExpression[433,438] operator="-"
              left: Literal[433,434] value=7 raw="7"
              right: Identifier[437,438] name="x"
  body[2]: ExpressionStatement[445,493]
    expression: CallExpression[445,492]
      callee: MemberExpression[445,456]
        object: Identifier[445,452] name="console"
        property: Identifier[453,456] name="log"
      arguments[0]: CallExpression[457,464]
        callee: Identifier[457,461] name="pick"
        arguments: Literal[462,463] value=0 raw="0"
      arguments[1]: CallExpression[466,473]
        callee: Identifier[466,470] name="pick"
        arguments: Literal[471,472] value=1 raw="1"
      arguments[2]: CallExpression[475,482]
        callee: Identifier[475,479] name="same"
        arguments: Literal[480,481] value=0 raw="0"
      arguments[3]: CallExpression[484,491]
        callee: Identifier[484,488] name="same"
        arguments: Literal[489,490] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function pick(x) {
  if (x) {
    return less(1);
    var never = missing(1);
  } else {
    return less(2);
  }
  function less(x) {
    return 7 - x;
  }
}
function same(x) {
  if (x) {
    return less(3);
    var never = missing(1);
  } else {
    return less(3);
  }
  function less(x) {
    return 7 - x;
  }
}
console.log(pick(0), pick(1), same(0), same(1));
```

## prints {"mode":"minify"}: code

```
function pick(x){if(x){return less(1);var never=missing(1)}else{return less(2)}function less(x){return 7-x}}function same(x){if(x){return less(3);var never=missing(1)}else{return less(3)}function less(x){return 7-x}}console.log(pick(0),pick(1),same(0),same(1));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function pick(x){return x?6:5}function same(x){return 4}console.log(pick(0),pick(1),same(0),same(1));
```

## prints {"mode":"copy"}: code

```
// Each exit calls a function with a constant, one before a `var` that never
// runs: their arguments go, and what each call gives still tells them apart.
function pick(x) {
	if (x) {
		return less(1);
		var never = missing(1);
	} else {
		return less(2);
	}
	function less(x) {
		return 7 - x;
	}
}
function same(x) {
	if (x) {
		return less(3);
		var never = missing(1);
	} else {
		return less(3);
	}
	function less(x) {
		return 7 - x;
	}
}
console.log(pick(0), pick(1), same(0), same(1));

```
