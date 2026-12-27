## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,21] )[21,22] {[23,24] return[26,32] name[33,37] ?[38,39] void[40,44] num[45,46] :[47,48] void[49,53] num[54,55] ;[55,56] }[57,58] function[59,67] name[68,73] ([73,74] name[74,78] ,[78,79] name[80,83] )[83,84] {[85,86] if[88,90] ([91,92] name[92,96] )[96,97] return[98,104] name[105,109] ?[110,111] void[112,116] num[117,118] :[119,120] void[121,125] num[126,127] ;[127,128] name[130,133] .[133,134] name[134,138] ([138,139] string[139,145|140,144]="late" )[145,146] ;[146,147] }[148,149] var[150,153] name[154,157] =[158,159] [[160,161] ][161,162] ;[162,163] name[164,171] .[171,172] name[172,175] ([175,176] name[176,183] ([183,184] num[184,185] )[185,186] ,[186,187] name[188,195] ([195,196] num[196,197] )[197,198] ,[198,199] name[200,205] ([205,206] num[206,207] ,[207,208] name[209,212] )[212,213] ,[213,214] name[215,220] ([220,221] num[221,222] ,[222,223] name[224,227] )[227,228] ,[228,229] name[230,233] .[233,234] name[234,238] ([238,239] )[239,240] )[240,241] ;[241,242] end=243
```

## parses: tree

```
Program[0,243] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,16] name="nothing"
    params: Identifier[17,21] name="flag"
    body: BlockStatement[23,58]
      body: ReturnStatement[26,56]
        argument: ConditionalExpression[33,55]
          test: Identifier[33,37] name="flag"
          consequent: UnaryExpression[40,46] prefix operator="void"
            argument: Literal[45,46] value=5 raw="5"
          alternate: UnaryExpression[49,55] prefix operator="void"
            argument: Literal[54,55] value=0 raw="0"
  body[1]: FunctionDeclaration[59,149]
    id: Identifier[68,73] name="early"
    params[0]: Identifier[74,78] name="flag"
    params[1]: Identifier[80,83] name="log"
    body: BlockStatement[85,149]
      body[0]: IfStatement[88,128]
        test: Identifier[92,96] name="flag"
        consequent: ReturnStatement[98,128]
          argument: ConditionalExpression[105,127]
            test: Identifier[105,109] name="flag"
            consequent: UnaryExpression[112,118] prefix operator="void"
              argument: Literal[117,118] value=0 raw="0"
            alternate: UnaryExpression[121,127] prefix operator="void"
              argument: Literal[126,127] value=0 raw="0"
      body[1]: ExpressionStatement[130,147]
        expression: CallExpression[130,146]
          callee: MemberExpression[130,138]
            object: Identifier[130,133] name="log"
            property: Identifier[134,138] name="push"
          arguments: Literal[139,145] value="late" raw="\"late\""
  body[2]: VariableDeclaration[150,163] kind="var"
    declarations: VariableDeclarator[154,162]
      id: Identifier[154,157] name="log"
      init: ArrayExpression[160,162]
  body[3]: ExpressionStatement[164,242]
    expression: CallExpression[164,241]
      callee: MemberExpression[164,175]
        object: Identifier[164,171] name="console"
        property: Identifier[172,175] name="log"
      arguments[0]: CallExpression[176,186]
        callee: Identifier[176,183] name="nothing"
        arguments: Literal[184,185] value=1 raw="1"
      arguments[1]: CallExpression[188,198]
        callee: Identifier[188,195] name="nothing"
        arguments: Literal[196,197] value=0 raw="0"
      arguments[2]: CallExpression[200,213]
        callee: Identifier[200,205] name="early"
        arguments[0]: Literal[206,207] value=1 raw="1"
        arguments[1]: Identifier[209,212] name="log"
      arguments[3]: CallExpression[215,228]
        callee: Identifier[215,220] name="early"
        arguments[0]: Literal[221,222] value=0 raw="0"
        arguments[1]: Identifier[224,227] name="log"
      arguments[4]: CallExpression[230,240]
        callee: MemberExpression[230,238]
          object: Identifier[230,233] name="log"
          property: Identifier[234,238] name="join"
```

## prints {"mode":"beautify"}: code

```
function nothing(flag) {
  return flag ? void 5 : void 0;
}
function early(flag, log) {
  if (flag) return flag ? void 0 : void 0;
  log.push("late");
}
var log = [];
console.log(nothing(1), nothing(0), early(1, log), early(0, log), log.join());
```

## prints {"mode":"minify"}: code

```
function nothing(flag){return flag?void 5:void 0}function early(flag,log){if(flag)return flag?void 0:void 0;log.push("late")}var log=[];console.log(nothing(1),nothing(0),early(1,log),early(0,log),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function nothing(flag){}function early(flag,log){flag||log.push("late")}var log=[];console.log(nothing(1),nothing(0),early(1,log),early(0,log),log.join());
```

## prints {"mode":"copy"}: code

```
function nothing(flag) {
	return flag ? void 5 : void 0;
}
function early(flag, log) {
	if (flag) return flag ? void 0 : void 0;
	log.push("late");
}
var log = [];
console.log(nothing(1), nothing(0), early(1, log), early(0, log), log.join());

```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"emptyGroups"}}: code

```
function l(o,l){o||l.push("late")}var g=[];console.log(void 0,void 0,l(1,g),l(0,g),g.join());
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"emptyGroups"}}: check

```
{"profiles":172,"actualScript":86,"actualModule":86,"recovered":true}
```
