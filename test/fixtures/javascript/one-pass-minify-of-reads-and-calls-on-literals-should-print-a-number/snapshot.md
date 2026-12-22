## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] return[20,26] name[27,32] .[32,33] name[33,40] ([40,41] num[41,42] )[42,43] ;[43,44] }[45,46] var[47,50] name[51,54] =[55,56] num[57,58] ,[58,59] name[60,64] =[65,66] num[67,70] ,[70,71] name[72,76] =[77,78] num[79,80] ,[80,81] name[82,87] =[88,89] num[90,91] ,[91,92] name[93,96] =[97,98] num[99,103]=1e+21 ,[103,104] name[105,108] =[109,110] [[111,112] ][112,113] ;[113,114] name[115,118] .[118,119] name[119,122] _=[123,125] string[126,128|127,127]="" ;[128,129] name[130,133] .[133,134] name[134,138] ([138,139] name[139,142] .[142,143] name[143,146] ,[146,147] name[148,151] .[151,152] name[152,155] ,[155,156] name[157,161] .[161,162] name[162,169] ([169,170] num[170,171] )[171,172] ,[172,173] name[174,178] .[178,179] name[179,186] ([186,187] num[187,188] )[188,189] ,[189,190] name[191,195] .[195,196] name[196,203] ([203,204] )[204,205] ,[205,206] name[207,210] .[210,211] name[211,214] ,[214,215] name[216,222] ([222,223] )[223,224] )[224,225] ;[225,226] function[227,235] name[236,241] ([241,242] name[242,243] )[243,244] {[245,246] name[247,248] .[248,249] name[249,252] ;[252,253] return[254,260] name[261,262] ;[262,263] }[264,265] name[266,269] .[269,270] name[270,274] ([274,275] name[275,280] ([280,281] name[281,284] )[284,285] )[285,286] ;[286,287] name[288,295] .[295,296] name[296,299] ([299,300] name[300,303] .[303,304] name[304,308] ([308,309] )[309,310] )[310,311] ;[311,312] end=313
```

## parses: tree

```
Program[0,313] sourceType="module"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,15] name="before"
    body: BlockStatement[18,46]
      body: ReturnStatement[20,44]
        argument: CallExpression[27,43]
          callee: MemberExpression[27,40]
            object: Identifier[27,32] name="early"
            property: Identifier[33,40] name="toFixed"
          arguments: Literal[41,42] value=1 raw="1"
  body[1]: VariableDeclaration[47,114] kind="var"
    declarations[0]: VariableDeclarator[51,58]
      id: Identifier[51,54] name="one"
      init: Literal[57,58] value=1 raw="1"
    declarations[1]: VariableDeclarator[60,70]
      id: Identifier[60,64] name="half"
      init: Literal[67,70] value=0.5 raw="0.5"
    declarations[2]: VariableDeclarator[72,80]
      id: Identifier[72,76] name="zero"
      init: Literal[79,80] value=0 raw="0"
    declarations[3]: VariableDeclarator[82,91]
      id: Identifier[82,87] name="early"
      init: Literal[90,91] value=0 raw="0"
    declarations[4]: VariableDeclarator[93,103]
      id: Identifier[93,96] name="big"
      init: Literal[99,103] value=1e+21 raw="1e21"
    declarations[5]: VariableDeclarator[105,113]
      id: Identifier[105,108] name="log"
      init: ArrayExpression[111,113]
  body[2]: ExpressionStatement[115,129]
    expression: AssignmentExpression[115,128] operator="+="
      left: MemberExpression[115,122]
        object: Identifier[115,118] name="one"
        property: Identifier[119,122] name="foo"
      right: Literal[126,128] raw="\"\""
  body[3]: ExpressionStatement[130,226]
    expression: CallExpression[130,225]
      callee: MemberExpression[130,138]
        object: Identifier[130,133] name="log"
        property: Identifier[134,138] name="push"
      arguments[0]: MemberExpression[139,146]
        object: Identifier[139,142] name="one"
        property: Identifier[143,146] name="foo"
      arguments[1]: MemberExpression[148,155]
        object: Identifier[148,151] name="one"
        property: Identifier[152,155] name="bar"
      arguments[2]: CallExpression[157,172]
        callee: MemberExpression[157,169]
          object: Identifier[157,161] name="half"
          property: Identifier[162,169] name="toFixed"
        arguments: Literal[170,171] value=1 raw="1"
      arguments[3]: CallExpression[174,189]
        callee: MemberExpression[174,186]
          object: Identifier[174,178] name="zero"
          property: Identifier[179,186] name="toFixed"
        arguments: Literal[187,188] value=1 raw="1"
      arguments[4]: CallExpression[191,205]
        callee: MemberExpression[191,203]
          object: Identifier[191,195] name="zero"
          property: Identifier[196,203] name="valueOf"
      arguments[5]: MemberExpression[207,214]
        object: Identifier[207,210] name="big"
        property: Identifier[211,214] name="foo"
      arguments[6]: CallExpression[216,224]
        callee: Identifier[216,222] name="before"
  body[4]: FunctionDeclaration[227,265]
    id: Identifier[236,241] name="count"
    params: Identifier[242,243] name="n"
    body: BlockStatement[245,265]
      body[0]: ExpressionStatement[247,253]
        expression: MemberExpression[247,252]
          object: Identifier[247,248] name="n"
          property: Identifier[249,252] name="foo"
      body[1]: ReturnStatement[254,263]
        argument: Identifier[261,262] name="n"
  body[5]: ExpressionStatement[266,287]
    expression: CallExpression[266,286]
      callee: MemberExpression[266,274]
        object: Identifier[266,269] name="log"
        property: Identifier[270,274] name="push"
      arguments: CallExpression[275,285]
        callee: Identifier[275,280] name="count"
        arguments: Identifier[281,284] name="one"
  body[6]: ExpressionStatement[288,312]
    expression: CallExpression[288,311]
      callee: MemberExpression[288,299]
        object: Identifier[288,295] name="console"
        property: Identifier[296,299] name="log"
      arguments: CallExpression[300,310]
        callee: MemberExpression[300,308]
          object: Identifier[300,303] name="log"
          property: Identifier[304,308] name="join"
```

## prints {"mode":"beautify"}: code

```
function before() {
  return early.toFixed(1);
}
var one = 1, half = .5, zero = 0, early = 0, big = 1e21, log = [];
one.foo += "";
log.push(
  one.foo,
  one.bar,
  half.toFixed(1),
  zero.toFixed(1),
  zero.valueOf(),
  big.foo,
  before()
);
function count(n) {
  n.foo;
  return n;
}
log.push(count(one));
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
function before(){return early.toFixed(1)}var one=1,half=.5,zero=0,early=0,big=1e21,log=[];one.foo+="";log.push(one.foo,one.bar,half.toFixed(1),zero.toFixed(1),zero.valueOf(),big.foo,before());function count(n){n.foo;return n}log.push(count(one));console.log(log.join());
```

## prints {"mode":"copy"}: code

```
function before() { return early.toFixed(1); } var one = 1, half = 0.5, zero = 0, early = 0, big = 1e21, log = []; one.foo += ""; log.push(one.foo, one.bar, half.toFixed(1), zero.toFixed(1), zero.valueOf(), big.foo, before()); function count(n) { n.foo; return n; } log.push(count(one)); console.log(log.join());

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var zero=0,early=0,log=[];1..foo+="",log.push(1..foo,1..bar,"0.5","0.0",0,1e21.foo,early.toFixed(1)),log.push((1..foo,1)),console.log(log.join());
```
