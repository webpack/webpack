## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] for[11,14] ([15,16] var[16,19] name[20,21] name[22,24] [[25,26] ][26,27] )[27,28] {[29,30] name[32,39] .[39,40] name[40,43] ([43,44] string[44,47|45,46]="x" )[47,48] ;[48,49] if[51,53] ([54,55] true[55,59] )[59,60] {[61,62] name[65,72] .[72,73] name[73,76] ([76,77] string[77,80|78,79]="y" )[80,81] ;[81,82] if[85,87] ([88,89] name[89,90] ++/--[90,92] )[92,93] name[94,101] .[101,102] name[102,105] ([105,106] string[106,109|107,108]="z" )[109,110] ;[110,111] }[113,114] }[115,116] while[117,122] ([123,124] name[124,125] </>/<=/>=[126,127] num[128,129] )[129,130] {[131,132] name[134,141] .[141,142] name[142,145] ([145,146] string[146,149|147,148]="w" )[149,150] ;[150,151] {[153,154] name[157,164] .[164,165] name[165,168] ([168,169] string[169,172|170,171]="v" )[172,173] ;[173,174] name[177,178] ++/--[178,180] ;[180,181] if[184,186] ([187,188] name[188,189] )[189,190] name[191,198] .[198,199] name[199,202] ([202,203] string[203,206|204,205]="u" )[206,207] ;[207,208] }[210,211] }[212,213] name[214,221] .[221,222] name[222,225] ([225,226] string[226,231|227,230]="end" ,[231,232] name[233,234] )[234,235] ;[235,236] end=237
```

## parses: tree

```
Program[0,237] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ForOfStatement[11,116]
    left: VariableDeclaration[16,21] kind="var"
      declarations: VariableDeclarator[20,21]
        id: Identifier[20,21] name="v"
    right: ArrayExpression[25,27]
    body: BlockStatement[29,116]
      body[0]: ExpressionStatement[32,49]
        expression: CallExpression[32,48]
          callee: MemberExpression[32,43]
            object: Identifier[32,39] name="console"
            property: Identifier[40,43] name="log"
          arguments: Literal[44,47] value="x" raw="\"x\""
      body[1]: IfStatement[51,114]
        test: Literal[55,59] value=true raw="true"
        consequent: BlockStatement[61,114]
          body[0]: ExpressionStatement[65,82]
            expression: CallExpression[65,81]
              callee: MemberExpression[65,76]
                object: Identifier[65,72] name="console"
                property: Identifier[73,76] name="log"
              arguments: Literal[77,80] value="y" raw="\"y\""
          body[1]: IfStatement[85,111]
            test: UpdateExpression[89,92] operator="++"
              argument: Identifier[89,90] name="a"
            consequent: ExpressionStatement[94,111]
              expression: CallExpression[94,110]
                callee: MemberExpression[94,105]
                  object: Identifier[94,101] name="console"
                  property: Identifier[102,105] name="log"
                arguments: Literal[106,109] value="z" raw="\"z\""
  body[2]: WhileStatement[117,213]
    test: BinaryExpression[124,129] operator=">"
      left: Identifier[124,125] name="a"
      right: Literal[128,129] value=5 raw="5"
    body: BlockStatement[131,213]
      body[0]: ExpressionStatement[134,151]
        expression: CallExpression[134,150]
          callee: MemberExpression[134,145]
            object: Identifier[134,141] name="console"
            property: Identifier[142,145] name="log"
          arguments: Literal[146,149] value="w" raw="\"w\""
      body[1]: BlockStatement[153,211]
        body[0]: ExpressionStatement[157,174]
          expression: CallExpression[157,173]
            callee: MemberExpression[157,168]
              object: Identifier[157,164] name="console"
              property: Identifier[165,168] name="log"
            arguments: Literal[169,172] value="v" raw="\"v\""
        body[1]: ExpressionStatement[177,181]
          expression: UpdateExpression[177,180] operator="--"
            argument: Identifier[177,178] name="a"
        body[2]: IfStatement[184,208]
          test: Identifier[188,189] name="a"
          consequent: ExpressionStatement[191,208]
            expression: CallExpression[191,207]
              callee: MemberExpression[191,202]
                object: Identifier[191,198] name="console"
                property: Identifier[199,202] name="log"
              arguments: Literal[203,206] value="u" raw="\"u\""
  body[3]: ExpressionStatement[214,236]
    expression: CallExpression[214,235]
      callee: MemberExpression[214,225]
        object: Identifier[214,221] name="console"
        property: Identifier[222,225] name="log"
      arguments[0]: Literal[226,231] value="end" raw="\"end\""
      arguments[1]: Identifier[233,234] name="a"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
for (var v of []) {
  console.log("x");
  if (true) {
    console.log("y");
    if (a++) console.log("z");
  }
}
while (a > 5) {
  console.log("w");
  {
    console.log("v");
    a--;
    if (a) console.log("u");
  }
}
console.log("end", a);
```

## prints {"mode":"minify"}: code

```
var a=1;for(var v of[]){console.log("x");if(true){console.log("y");if(a++)console.log("z")}}while(a>5){console.log("w");{console.log("v");a--;if(a)console.log("u")}}console.log("end",a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=1;for(var v of[])console.log("x"),console.log("y"),a++&&console.log("z");for(;a>5;)console.log("w"),console.log("v"),a--,a&&console.log("u");console.log("end",a);
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":false}: code

```
var a=1;for(var v of[]){console.log("x");console.log("y");a++&&console.log("z")}for(;a>5;){console.log("w");console.log("v");a--;a&&console.log("u")}console.log("end",a);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
var a=1;for(var v of[])console.log("x"),console.log("y"),a++&&console.log("z");for(;a>5;)console.log("w"),console.log("v"),a--,a&&console.log("u");console.log("end",a);
```

## prints {"mode":"copy"}: code

```
var a = 1;
for (var v of []) {
	console.log("x");
	if (true) {
		console.log("y");
		if (a++) console.log("z");
	}
}
while (a > 5) {
	console.log("w");
	{
		console.log("v");
		a--;
		if (a) console.log("u");
	}
}
console.log("end", a);

```
