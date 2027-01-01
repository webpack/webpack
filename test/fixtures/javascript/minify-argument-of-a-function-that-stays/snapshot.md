## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,154|81,154|79,81]// comment[155,183|157,183|155,157]// function[184,192] name[193,197] ([197,198] name[198,203] )[203,204] {[205,206] return[208,214] name[215,220] ;[220,221] }[222,223] var[224,227] name[228,231] =[232,233] [[234,235] ][235,236] ;[236,237] function[238,246] name[247,250] ([250,251] name[251,256] )[256,257] {[258,259] name[261,264] .[264,265] name[265,269] ([269,270] name[270,275] )[275,276] ;[276,277] return[279,285] name[286,291] *[292,293] num[294,295] ;[295,296] }[297,298] new[299,302] ([303,304] function[304,312] ([313,314] )[314,315] {[316,317] this[319,323] [[323,324] name[324,327] .[327,328] name[328,332] ([332,333] )[333,334] +/-[335,336] string[337,342|338,341]="key" ][342,343] =[344,345] num[346,347] ;[347,348] }[349,350] )[350,351] ([351,352] )[352,353] ;[353,354] {[355,356] name[358,361] name[362,367] =[368,369] name[370,373] ([373,374] num[374,375] )[375,376] ;[376,377] name[379,382] .[382,383] name[383,387] ([387,388] name[391,396] ,[396,397] name[400,404] ([404,405] ([405,406] ([406,407] )[407,408] =>[409,411] name[412,415] ([415,416] name[416,421] )[421,422] )[422,423] ([423,424] name[424,429] )[429,430] )[430,431] )[433,434] ;[434,435] }[436,437] name[438,445] .[445,446] name[446,449] ([449,450] name[450,453] .[453,454] name[454,458] ([458,459] )[459,460] )[460,461] ;[461,462] end=463
```

## parses: tree

```
Program[0,463] sourceType="module"
  body[0]: FunctionDeclaration[184,223]
    id: Identifier[193,197] name="pass"
    params: Identifier[198,203] name="value"
    body: BlockStatement[205,223]
      body: ReturnStatement[208,221]
        argument: Identifier[215,220] name="value"
  body[1]: VariableDeclaration[224,237] kind="var"
    declarations: VariableDeclarator[228,236]
      id: Identifier[228,231] name="log"
      init: ArrayExpression[234,236]
  body[2]: FunctionDeclaration[238,298]
    id: Identifier[247,250] name="ask"
    params: Identifier[251,256] name="value"
    body: BlockStatement[258,298]
      body[0]: ExpressionStatement[261,277]
        expression: CallExpression[261,276]
          callee: MemberExpression[261,269]
            object: Identifier[261,264] name="log"
            property: Identifier[265,269] name="push"
          arguments: Identifier[270,275] name="value"
      body[1]: ReturnStatement[279,296]
        argument: BinaryExpression[286,295] operator="*"
          left: Identifier[286,291] name="value"
          right: Literal[294,295] value=2 raw="2"
  body[3]: ExpressionStatement[299,354]
    expression: NewExpression[299,353]
      callee: FunctionExpression[304,350]
        body: BlockStatement[316,350]
          body: ExpressionStatement[319,348]
            expression: AssignmentExpression[319,347] operator="="
              left: MemberExpression[319,343] computed
                object: ThisExpression[319,323]
                property: BinaryExpression[324,342] operator="+"
                  left: CallExpression[324,334]
                    callee: MemberExpression[324,332]
                      object: Identifier[324,327] name="log"
                      property: Identifier[328,332] name="join"
                  right: Literal[337,342] value="key" raw="\"key\""
              right: Literal[346,347] value=1 raw="1"
  body[4]: BlockStatement[355,437]
    body[0]: VariableDeclaration[358,377] kind="let"
      declarations: VariableDeclarator[362,376]
        id: Identifier[362,367] name="inner"
        init: CallExpression[370,376]
          callee: Identifier[370,373] name="ask"
          arguments: Literal[374,375] value=1 raw="1"
    body[1]: ExpressionStatement[379,435]
      expression: CallExpression[379,434]
        callee: MemberExpression[379,387]
          object: Identifier[379,382] name="log"
          property: Identifier[383,387] name="push"
        arguments[0]: Identifier[391,396] name="inner"
        arguments[1]: CallExpression[400,431]
          callee: Identifier[400,404] name="pass"
          arguments: CallExpression[405,430]
            callee: ArrowFunctionExpression[406,422] expression
              body: CallExpression[412,422]
                callee: Identifier[412,415] name="ask"
                arguments: Identifier[416,421] name="inner"
            arguments: Identifier[424,429] name="inner"
  body[5]: ExpressionStatement[438,462]
    expression: CallExpression[438,461]
      callee: MemberExpression[438,449]
        object: Identifier[438,445] name="console"
        property: Identifier[446,449] name="log"
      arguments: CallExpression[450,460]
        callee: MemberExpression[450,458]
          object: Identifier[450,453] name="log"
          property: Identifier[454,458] name="join"
```

## prints {"mode":"beautify"}: code

```
function pass(value) {
  return value;
}
var log = [];
function ask(value) {
  log.push(value);
  return value * 2;
}
new function () {
  this[log.join() + "key"] = 1;
}();
{
  let inner = ask(1);
  log.push(inner, pass((() => ask(inner))(inner)));
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
function pass(value){return value}var log=[];function ask(value){log.push(value);return value*2}new function(){this[log.join()+"key"]=1};{let inner=ask(1);log.push(inner,pass((()=>ask(inner))(inner)))}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function pass(value){return value}var log=[];function ask(value){return log.push(value),value*2}new function(){this[log.join()+"key"]=1};{let inner=ask(1);log.push(inner,pass(ask(inner)))}console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{"passes":2},"mangle":true}: code

```
function pass(o){return o}var log=[];function ask(o){return log.push(o),o*2}new function(){this[log.join()+`key`]=1};{let o=ask(1);log.push(o,pass(ask(o)))}console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true},"toplevel":true}: code

```
function pass(l){return l}var log=[];function ask(l){return log.push(l),l*2}new function(){this[log.join()+"key"]=1};{let l=ask(1);log.push(l,pass(ask(l)))}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// A function that stays where it is declared, as code setting unknown keys of
// `this` may read it, takes no argument into its body: a name of the block
// calling it is none there.
function pass(value) {
	return value;
}
var log = [];
function ask(value) {
	log.push(value);
	return value * 2;
}
new (function () {
	this[log.join() + "key"] = 1;
})();
{
	let inner = ask(1);
	log.push(
		inner,
		pass((() => ask(inner))(inner))
	);
}
console.log(log.join());

```
