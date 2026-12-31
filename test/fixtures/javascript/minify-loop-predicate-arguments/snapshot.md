## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,24] )[24,25] {[26,27] name[29,38] [[38,39] num[39,40] ][40,41] =[42,43] function[44,52] ([53,54] )[54,55] {[56,57] name[58,65] .[65,66] name[66,69] ([69,70] string[70,80|71,79]="override" )[80,81] ;[81,82] return[83,89] false[90,95] ;[95,96] }[97,98] ;[98,99] for[101,104] ([105,106] const[106,111] name[112,115] name[116,118] [[119,120] string[120,125|121,124]="key" ][125,126] )[126,127] {[128,129] if[132,134] ([135,136] name[136,145] ([145,146] name[146,149] )[149,150] )[150,151] throw[152,157] new[158,161] name[162,167] ([167,168] string[168,190|169,189]="unexpected predicate" )[190,191] ;[191,192] }[194,195] function[197,205] name[206,215] ([215,216] name[216,219] )[219,220] {[221,222] return[225,231] name[232,235] &&[236,238] name[239,242] ==/!=/===/!==[243,246] string[247,249|248,248]="" ;[249,250] }[252,253] }[254,255] name[256,261] ([261,262] null[262,266] )[266,267] ;[267,268] end=269
```

## parses: tree

```
Program[0,269] sourceType="module"
  body[0]: FunctionDeclaration[0,255]
    id: Identifier[9,14] name="visit"
    params: Identifier[15,24] name="available"
    body: BlockStatement[26,255]
      body[0]: ExpressionStatement[29,99]
        expression: AssignmentExpression[29,98] operator="="
          left: MemberExpression[29,41] computed
            object: Identifier[29,38] name="arguments"
            property: Literal[39,40] value=0 raw="0"
          right: FunctionExpression[44,98]
            body: BlockStatement[56,98]
              body[0]: ExpressionStatement[58,82]
                expression: CallExpression[58,81]
                  callee: MemberExpression[58,69]
                    object: Identifier[58,65] name="console"
                    property: Identifier[66,69] name="log"
                  arguments: Literal[70,80] value="override" raw="\"override\""
              body[1]: ReturnStatement[83,96]
                argument: Literal[90,95] value=false raw="false"
      body[1]: ForOfStatement[101,195]
        left: VariableDeclaration[106,115] kind="const"
          declarations: VariableDeclarator[112,115]
            id: Identifier[112,115] name="key"
        right: ArrayExpression[119,126]
          elements: Literal[120,125] value="key" raw="\"key\""
        body: BlockStatement[128,195]
          body: IfStatement[132,192]
            test: CallExpression[136,150]
              callee: Identifier[136,145] name="available"
              arguments: Identifier[146,149] name="key"
            consequent: ThrowStatement[152,192]
              argument: NewExpression[158,191]
                callee: Identifier[162,167] name="Error"
                arguments: Literal[168,190] value="unexpected predicate" raw="\"unexpected predicate\""
      body[2]: FunctionDeclaration[197,253]
        id: Identifier[206,215] name="available"
        params: Identifier[216,219] name="key"
        body: BlockStatement[221,253]
          body: ReturnStatement[225,250]
            argument: LogicalExpression[232,249] operator="&&"
              left: Identifier[232,235] name="key"
              right: BinaryExpression[239,249] operator="!=="
                left: Identifier[239,242] name="key"
                right: Literal[247,249] raw="\"\""
  body[1]: ExpressionStatement[256,268]
    expression: CallExpression[256,267]
      callee: Identifier[256,261] name="visit"
      arguments: Literal[262,266] raw="null"
```

## prints {"mode":"beautify"}: code

```
function visit(available) {
  arguments[0] = function () {
    console.log("override");
    return false;
  };
  for (const key of ["key"]) {
    if (available(key)) throw new Error("unexpected predicate");
  }
  function available(key) {
    return key && key !== "";
  }
}
visit(null);
```

## prints {"mode":"minify"}: code

```
function visit(available){arguments[0]=function(){console.log("override");return false};for(const key of["key"]){if(available(key))throw new Error("unexpected predicate")}function available(key){return key&&key!==""}}visit(null);
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function visit(available){arguments[0]=function(){return console.log("override"),!1};for(let key of["key"])if(available(key))throw Error("unexpected predicate");function available(key){return key&&key!==""}}visit(null);
```

## prints {"mode":"copy"}: code

```
function visit(available) {
	arguments[0] = function () { console.log("override"); return false; };
	for (const key of ["key"]) {
		if (available(key)) throw new Error("unexpected predicate");
	}
	function available(key) {
		return key && key !== "";
	}
}
visit(null);

```
