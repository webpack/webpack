## tokenizes: tokens

```
comment[0,80|2,80|0,2]// var[81,84] name[85,89] =[90,91] [[92,93] ][93,94] ;[94,95] function[96,104] name[105,106] ([106,107] name[107,108] )[108,109] {[110,111] name[113,117] .[117,118] name[118,122] ([122,123] name[123,124] )[124,125] ;[125,126] return[128,134] name[135,136] ;[136,137] }[138,139] function[140,148] name[149,153] ([153,154] )[154,155] {[156,157] return[159,165] string[166,171|167,170]="abc" ;[171,172] }[173,174] name[175,182] .[182,183] name[183,186] ([186,187] function[187,195] ([196,197] )[197,198] {[199,200] return[201,207] string[208,212|209,211]="ab" ;[212,213] }[214,215] ([215,216] )[216,217] .[217,218] name[218,224] ,[224,225] ([226,227] ([227,228] )[228,229] =>[230,232] string[233,238|234,237]="xyz" )[238,239] ([239,240] )[240,241] [[241,242] num[242,243] ][243,244] ,[244,245] name[246,250] ([250,251] )[251,252] .[252,253] name[253,259] )[259,260] ;[260,261] name[262,269] .[269,270] name[270,273] ([273,274] function[274,282] ([283,284] name[284,285] )[285,286] {[287,288] return[289,295] string[296,300|297,299]="ab" ;[300,301] }[302,303] ([303,304] name[304,305] ([305,306] num[306,307] )[307,308] )[308,309] .[309,310] name[310,316] )[316,317] ;[317,318] name[319,326] .[326,327] name[327,330] ([330,331] function[331,339] ([340,341] )[341,342] {[343,344] name[345,346] ([346,347] num[347,348] )[348,349] ;[349,350] return[351,357] string[358,362|359,361]="ab" ;[362,363] }[364,365] ([365,366] )[366,367] .[367,368] name[368,374] ,[374,375] name[376,380] )[380,381] ;[381,382] end=383
```

## parses: tree

```
Program[0,383] sourceType="module"
  body[0]: VariableDeclaration[81,95] kind="var"
    declarations: VariableDeclarator[85,94]
      id: Identifier[85,89] name="seen"
      init: ArrayExpression[92,94]
  body[1]: FunctionDeclaration[96,139]
    id: Identifier[105,106] name="f"
    params: Identifier[107,108] name="v"
    body: BlockStatement[110,139]
      body[0]: ExpressionStatement[113,126]
        expression: CallExpression[113,125]
          callee: MemberExpression[113,122]
            object: Identifier[113,117] name="seen"
            property: Identifier[118,122] name="push"
          arguments: Identifier[123,124] name="v"
      body[1]: ReturnStatement[128,137]
        argument: Identifier[135,136] name="v"
  body[2]: FunctionDeclaration[140,174]
    id: Identifier[149,153] name="name"
    body: BlockStatement[156,174]
      body: ReturnStatement[159,172]
        argument: Literal[166,171] value="abc" raw="\"abc\""
  body[3]: ExpressionStatement[175,261]
    expression: CallExpression[175,260]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments[0]: MemberExpression[187,224]
        object: CallExpression[187,217]
          callee: FunctionExpression[187,215]
            body: BlockStatement[199,215]
              body: ReturnStatement[201,213]
                argument: Literal[208,212] value="ab" raw="\"ab\""
        property: Identifier[218,224] name="length"
      arguments[1]: MemberExpression[226,244] computed
        object: CallExpression[226,241]
          callee: ArrowFunctionExpression[227,238] expression
            body: Literal[233,238] value="xyz" raw="\"xyz\""
        property: Literal[242,243] value=1 raw="1"
      arguments[2]: MemberExpression[246,259]
        object: CallExpression[246,252]
          callee: Identifier[246,250] name="name"
        property: Identifier[253,259] name="length"
  body[4]: ExpressionStatement[262,318]
    expression: CallExpression[262,317]
      callee: MemberExpression[262,273]
        object: Identifier[262,269] name="console"
        property: Identifier[270,273] name="log"
      arguments: MemberExpression[274,316]
        object: CallExpression[274,309]
          callee: FunctionExpression[274,303]
            params: Identifier[284,285] name="a"
            body: BlockStatement[287,303]
              body: ReturnStatement[289,301]
                argument: Literal[296,300] value="ab" raw="\"ab\""
          arguments: CallExpression[304,308]
            callee: Identifier[304,305] name="f"
            arguments: Literal[306,307] value=1 raw="1"
        property: Identifier[310,316] name="length"
  body[5]: ExpressionStatement[319,382]
    expression: CallExpression[319,381]
      callee: MemberExpression[319,330]
        object: Identifier[319,326] name="console"
        property: Identifier[327,330] name="log"
      arguments[0]: MemberExpression[331,374]
        object: CallExpression[331,367]
          callee: FunctionExpression[331,365]
            body: BlockStatement[343,365]
              body[0]: ExpressionStatement[345,350]
                expression: CallExpression[345,349]
                  callee: Identifier[345,346] name="f"
                  arguments: Literal[347,348] value=2 raw="2"
              body[1]: ReturnStatement[351,363]
                argument: Literal[358,362] value="ab" raw="\"ab\""
        property: Identifier[368,374] name="length"
      arguments[1]: Identifier[376,380] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function f(v) {
  seen.push(v);
  return v;
}
function name() {
  return "abc";
}
console.log(
  function () {
    return "ab";
  }()
    .length,
  (() => "xyz")()[1],
  name().length
);
console.log(
  function (a) {
    return "ab";
  }(f(1))
    .length
);
console.log(
  function () {
    f(2);
    return "ab";
  }()
    .length,
  seen
);
```

## prints {"mode":"minify"}: code

```
var seen=[];function f(v){seen.push(v);return v}function name(){return"abc"}console.log(function(){return"ab"}().length,(()=>"xyz")()[1],name().length);console.log(function(a){return"ab"}(f(1)).length);console.log(function(){f(2);return"ab"}().length,seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function f(v){return seen.push(v),v}function name(){return"abc"}console.log(2,"y",name().length),console.log(function(){return"ab"}(f(1)).length),console.log((f(2),"ab").length,seen);
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var seen=[];function f(n){return seen.push(n),n}console.log(2,"y",3),console.log(function(){return"ab"}(f(1)).length),console.log((f(2),"ab").length,seen);
```

## prints {"mode":"copy"}: code

```
// A string's length or code unit read off a call printing as that string folds.
var seen = [];
function f(v) {
	seen.push(v);
	return v;
}
function name() {
	return "abc";
}
console.log(function () { return "ab"; }().length, (() => "xyz")()[1], name().length);
console.log(function (a) { return "ab"; }(f(1)).length);
console.log(function () { f(2); return "ab"; }().length, seen);

```
