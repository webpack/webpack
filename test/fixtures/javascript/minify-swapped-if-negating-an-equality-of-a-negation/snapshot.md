## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,16] =[17,18] num[19,20] ;[20,21] if[22,24] ([25,26] !/~[26,27] ([27,28] false[28,33] ==/!=/===/!==[34,37] name[38,39] )[39,40] )[40,41] ;[41,42] else[43,47] name[48,55] .[55,56] name[56,59] ([59,60] string[60,67|61,66]="false" )[67,68] ;[68,69] if[70,72] ([73,74] !/~[74,75] ([75,76] true[76,80] ==/!=/===/!==[81,84] name[85,86] )[86,87] )[87,88] ;[88,89] else[90,94] name[95,102] .[102,103] name[103,106] ([106,107] string[107,113|108,112]="true" )[113,114] ;[114,115] if[116,118] ([119,120] !/~[120,121] ([121,122] !/~[122,123] name[123,124] ==/!=/===/!==[125,128] name[129,130] )[130,131] )[131,132] ;[132,133] else[134,138] name[139,146] .[146,147] name[147,150] ([150,151] string[151,158|152,157]="not a" )[158,159] ;[159,160] name[161,168] .[168,169] name[169,172] ([172,173] ([175,176] function[176,184] ([185,186] )[186,187] {[188,189] if[192,194] ([195,196] !/~[196,197] ([197,198] false[198,203] ==/!=/===/!==[204,207] ([208,209] name[209,210] &[211,212] num[213,214] )[214,215] )[215,216] )[216,217] {[218,219] }[222,223] else[224,228] return[229,235] string[236,246|237,245]="returned" ;[246,247] }[249,250] )[250,251] ([251,252] )[252,253] )[254,255] ;[255,256] end=257
```

## parses: tree

```
Program[0,257] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=3 raw="3"
  body[1]: VariableDeclaration[11,21] kind="var"
    declarations: VariableDeclarator[15,20]
      id: Identifier[15,16] name="a"
      init: Literal[19,20] value=0 raw="0"
  body[2]: IfStatement[22,69]
    test: UnaryExpression[26,40] prefix operator="!"
      argument: BinaryExpression[28,39] operator="==="
        left: Literal[28,33] value=false raw="false"
        right: Identifier[38,39] name="x"
    consequent: EmptyStatement[41,42]
    alternate: ExpressionStatement[48,69]
      expression: CallExpression[48,68]
        callee: MemberExpression[48,59]
          object: Identifier[48,55] name="console"
          property: Identifier[56,59] name="log"
        arguments: Literal[60,67] value="false" raw="\"false\""
  body[3]: IfStatement[70,115]
    test: UnaryExpression[74,87] prefix operator="!"
      argument: BinaryExpression[76,86] operator="==="
        left: Literal[76,80] value=true raw="true"
        right: Identifier[85,86] name="x"
    consequent: EmptyStatement[88,89]
    alternate: ExpressionStatement[95,115]
      expression: CallExpression[95,114]
        callee: MemberExpression[95,106]
          object: Identifier[95,102] name="console"
          property: Identifier[103,106] name="log"
        arguments: Literal[107,113] value="true" raw="\"true\""
  body[4]: IfStatement[116,160]
    test: UnaryExpression[120,131] prefix operator="!"
      argument: BinaryExpression[122,130] operator="==="
        left: UnaryExpression[122,124] prefix operator="!"
          argument: Identifier[123,124] name="a"
        right: Identifier[129,130] name="x"
    consequent: EmptyStatement[132,133]
    alternate: ExpressionStatement[139,160]
      expression: CallExpression[139,159]
        callee: MemberExpression[139,150]
          object: Identifier[139,146] name="console"
          property: Identifier[147,150] name="log"
        arguments: Literal[151,158] value="not a" raw="\"not a\""
  body[5]: ExpressionStatement[161,256]
    expression: CallExpression[161,255]
      callee: MemberExpression[161,172]
        object: Identifier[161,168] name="console"
        property: Identifier[169,172] name="log"
      arguments: CallExpression[175,253]
        callee: FunctionExpression[176,250]
          body: BlockStatement[188,250]
            body: IfStatement[192,247]
              test: UnaryExpression[196,216] prefix operator="!"
                argument: BinaryExpression[198,215] operator="==="
                  left: Literal[198,203] value=false raw="false"
                  right: BinaryExpression[209,214] operator="&"
                    left: Identifier[209,210] name="x"
                    right: Literal[213,214] value=0 raw="0"
              consequent: BlockStatement[218,223]
              alternate: ReturnStatement[229,247]
                argument: Literal[236,246] value="returned" raw="\"returned\""
```

## prints {"mode":"beautify"}: code

```
var x = 3;
var a = 0;
if (!(false === x)) ; else console.log("false");
if (!(true === x)) ; else console.log("true");
if (!(!a === x)) ; else console.log("not a");
console.log(
  function() {
    if (!(false === (x & 0))) {} else return "returned";
  }()
);
```

## prints {"mode":"minify"}: code

```
var x=3;var a=0;if(!(false===x));else console.log("false");if(!(true===x));else console.log("true");if(!(!a===x));else console.log("not a");console.log(function(){if(!(false===(x&0))){}else return"returned"}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=3,a=0;if(!1===x)console.log("false");if(!0===x)console.log("true");if(!a===x)console.log("not a");console.log(function(){if(!1===(x&0))return"returned"}());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var x=3,a=0;if(!1===x)console.log("false");if(!0===x)console.log("true");if(!a===x)console.log("not a");console.log(function(){if(!1===(x&0))return"returned"}());
```

## prints {"mode":"copy"}: code

```
var x = 3;
var a = 0;
if (!(false === x));
else console.log("false");
if (!(true === x));
else console.log("true");
if (!(!a === x));
else console.log("not a");
console.log(
	(function () {
		if (!(false === (x & 0))) {
		} else return "returned";
	})()
);

```
