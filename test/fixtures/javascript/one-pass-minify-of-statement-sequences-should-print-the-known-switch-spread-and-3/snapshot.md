## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] string[12,19|13,18]="label" ;[19,20] function[22,30] name[31,35] ([35,36] name[36,41] ,[41,42] name[43,48] )[48,49] {[50,51] return[53,59] [[60,61] name[61,66] ,[66,67] name[68,73] ][73,74] ;[74,75] }[76,77] function[79,87] name[88,96] ([96,97] name[97,100] )[100,101] {[102,103] return[105,111] !/~[112,113] name[113,116] ;[116,117] }[118,119] name[121,123] ([123,124] string[124,188|125,187]="should print the value a unary operator on a known value makes" ,[188,189] ([190,191] )[191,192] =>[193,195] {[196,197] name[199,205] ([205,206] name[206,210] ([210,211] !/~[211,212] name[212,217] ,[217,218] +/-[219,220] string[220,223|221,222]="2" )[223,224] )[224,225] .[225,226] name[226,233] ([233,234] [[234,235] false[235,240] ,[240,241] +/-[242,243] num[243,244] ][244,245] )[245,246] ;[246,247] name[249,255] ([255,256] name[256,260] ([260,261] !/~[261,262] num[262,263] ,[263,264] !/~[265,266] ([266,267] num[267,268] +/-[269,270] num[271,272] )[272,273] )[273,274] )[274,275] .[275,276] name[276,283] ([283,284] [[284,285] +/-[285,286] num[286,287] ,[287,288] false[289,294] ][294,295] )[295,296] ;[296,297] name[299,305] ([305,306] name[306,310] ([310,311] !/~[311,312] name[312,315] ,[315,316] !/~[317,318] name[318,326] )[326,327] )[327,328] .[328,329] name[329,336] ([336,337] [[337,338] true[338,342] ,[342,343] false[344,349] ][349,350] )[350,351] ;[351,352] name[354,360] ([360,361] name[361,369] ([369,370] num[370,371] )[371,372] )[372,373] .[373,374] name[374,378] ([378,379] true[379,383] )[383,384] ;[384,385] name[387,393] ([393,394] name[394,402] ([402,403] num[403,404] )[404,405] )[405,406] .[406,407] name[407,411] ([411,412] false[412,417] )[417,418] ;[418,419] }[420,421] )[421,422] ;[422,423] end=424
```

## parses: tree

```
Program[0,424] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,9] name="LABEL"
      init: Literal[12,19] value="label" raw="\"label\""
  body[1]: FunctionDeclaration[22,77]
    id: Identifier[31,35] name="pass"
    params[0]: Identifier[36,41] name="value"
    params[1]: Identifier[43,48] name="other"
    body: BlockStatement[50,77]
      body: ReturnStatement[53,75]
        argument: ArrayExpression[60,74]
          elements[0]: Identifier[61,66] name="value"
          elements[1]: Identifier[68,73] name="other"
  body[2]: FunctionDeclaration[79,119]
    id: Identifier[88,96] name="shadowed"
    params: Identifier[97,100] name="NaN"
    body: BlockStatement[102,119]
      body: ReturnStatement[105,117]
        argument: UnaryExpression[112,116] prefix operator="!"
          argument: Identifier[113,116] name="NaN"
  body[3]: ExpressionStatement[121,423]
    expression: CallExpression[121,422]
      callee: Identifier[121,123] name="it"
      arguments[0]: Literal[124,188] value="should print the value a unary operator on a known value makes" raw="\"should print the value a unary operator on a known value makes\""
      arguments[1]: ArrowFunctionExpression[190,421]
        body: BlockStatement[196,421]
          body[0]: ExpressionStatement[199,247]
            expression: CallExpression[199,246]
              callee: MemberExpression[199,233]
                object: CallExpression[199,225]
                  callee: Identifier[199,205] name="expect"
                  arguments: CallExpression[206,224]
                    callee: Identifier[206,210] name="pass"
                    arguments[0]: UnaryExpression[211,217] prefix operator="!"
                      argument: Identifier[212,217] name="LABEL"
                    arguments[1]: UnaryExpression[219,223] prefix operator="-"
                      argument: Literal[220,223] value="2" raw="\"2\""
                property: Identifier[226,233] name="toEqual"
              arguments: ArrayExpression[234,245]
                elements[0]: Literal[235,240] value=false raw="false"
                elements[1]: UnaryExpression[242,244] prefix operator="-"
                  argument: Literal[243,244] value=2 raw="2"
          body[1]: ExpressionStatement[249,297]
            expression: CallExpression[249,296]
              callee: MemberExpression[249,283]
                object: CallExpression[249,275]
                  callee: Identifier[249,255] name="expect"
                  arguments: CallExpression[256,274]
                    callee: Identifier[256,260] name="pass"
                    arguments[0]: UnaryExpression[261,263] prefix operator="~"
                      argument: Literal[262,263] value=1 raw="1"
                    arguments[1]: UnaryExpression[265,273] prefix operator="!"
                      argument: BinaryExpression[267,272] operator="+"
                        left: Literal[267,268] value=1 raw="1"
                        right: Literal[271,272] value=1 raw="1"
                property: Identifier[276,283] name="toEqual"
              arguments: ArrayExpression[284,295]
                elements[0]: UnaryExpression[285,287] prefix operator="-"
                  argument: Literal[286,287] value=2 raw="2"
                elements[1]: Literal[289,294] value=false raw="false"
          body[2]: ExpressionStatement[299,352]
            expression: CallExpression[299,351]
              callee: MemberExpression[299,336]
                object: CallExpression[299,328]
                  callee: Identifier[299,305] name="expect"
                  arguments: CallExpression[306,327]
                    callee: Identifier[306,310] name="pass"
                    arguments[0]: UnaryExpression[311,315] prefix operator="!"
                      argument: Identifier[312,315] name="NaN"
                    arguments[1]: UnaryExpression[317,326] prefix operator="!"
                      argument: Identifier[318,326] name="Infinity"
                property: Identifier[329,336] name="toEqual"
              arguments: ArrayExpression[337,350]
                elements[0]: Literal[338,342] value=true raw="true"
                elements[1]: Literal[344,349] value=false raw="false"
          body[3]: ExpressionStatement[354,385]
            expression: CallExpression[354,384]
              callee: MemberExpression[354,378]
                object: CallExpression[354,373]
                  callee: Identifier[354,360] name="expect"
                  arguments: CallExpression[361,372]
                    callee: Identifier[361,369] name="shadowed"
                    arguments: Literal[370,371] value=0 raw="0"
                property: Identifier[374,378] name="toBe"
              arguments: Literal[379,383] value=true raw="true"
          body[4]: ExpressionStatement[387,419]
            expression: CallExpression[387,418]
              callee: MemberExpression[387,411]
                object: CallExpression[387,406]
                  callee: Identifier[387,393] name="expect"
                  arguments: CallExpression[394,405]
                    callee: Identifier[394,402] name="shadowed"
                    arguments: Literal[403,404] value=1 raw="1"
                property: Identifier[407,411] name="toBe"
              arguments: Literal[412,417] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
var LABEL = "label";
function pass(value, other) {
  return [value, other];
}
function shadowed(NaN) {
  return !NaN;
}
it(
  "should print the value a unary operator on a known value makes",
  () => {
    expect(pass(!LABEL, -"2")).toEqual([false, -2]);
    expect(pass(~1, !(1 + 1))).toEqual([-2, false]);
    expect(pass(!NaN, !Infinity)).toEqual([true, false]);
    expect(shadowed(0)).toBe(true);
    expect(shadowed(1)).toBe(false);
  }
);
```

## prints {"mode":"minify"}: code

```
var LABEL="label";function pass(value,other){return[value,other]}function shadowed(NaN){return!NaN}it("should print the value a unary operator on a known value makes",()=>{expect(pass(!LABEL,-"2")).toEqual([false,-2]);expect(pass(~1,!(1+1))).toEqual([-2,false]);expect(pass(!NaN,!Infinity)).toEqual([true,false]);expect(shadowed(0)).toBe(true);expect(shadowed(1)).toBe(false)});
```

## prints {"mode":"minify","module":true,"compress":{},"mangle":{}}: code

```
function e(e,a){return[e,a]}it("should print the value a unary operator on a known value makes",()=>{expect(e(!1,-2)).toEqual([!1,-2]),expect(e(-2,!1)).toEqual([-2,!1]),expect(e(!0,!1)).toEqual([!0,!1]),expect(!0).toBe(!0),expect(!1).toBe(!1)});
```

## prints {"mode":"copy"}: code

```
var LABEL = "label";

function pass(value, other) {
	return [value, other];
}

function shadowed(NaN) {
	return !NaN;
}

it("should print the value a unary operator on a known value makes", () => {
	expect(pass(!LABEL, -"2")).toEqual([false, -2]);
	expect(pass(~1, !(1 + 1))).toEqual([-2, false]);
	expect(pass(!NaN, !Infinity)).toEqual([true, false]);
	expect(shadowed(0)).toBe(true);
	expect(shadowed(1)).toBe(false);
});

```
