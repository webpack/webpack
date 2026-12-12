## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] var[14,17] name[18,21] =[22,23] [[24,25] ][25,26] ;[26,27] function[28,36] name[37,41] ([41,42] )[42,43] {[44,45] name[47,50] .[50,51] name[51,55] ([55,56] string[56,62|57,61]="load" )[62,63] ;[63,64] return[66,72] null[73,77] ;[77,78] }[79,80] function[81,89] name[90,97] ([97,98] )[98,99] {[100,101] const[103,108] name[109,114] =[115,116] name[117,121] ([121,122] )[122,123] ;[123,124] return[126,132] name[133,138] ==/!=/===/!==[139,142] ([143,144] name[144,148] ?[149,150] void[151,155] num[156,157] :[158,159] void[160,164] num[165,166] )[166,167] ||[168,170] name[171,176] ==/!=/===/!==[177,180] null[181,185] ;[185,186] }[187,188] function[189,197] name[198,205] ([205,206] )[206,207] {[208,209] const[211,216] name[217,222] =[223,224] name[225,229] ([229,230] )[230,231] ;[231,232] return[234,240] name[241,246] ==/!=/===/!==[247,250] ([251,252] name[252,256] ?[257,258] void[259,263] num[264,265] :[266,267] void[268,272] num[273,274] )[274,275] &&[276,278] name[279,284] ==/!=/===/!==[285,288] null[289,293] ;[293,294] }[295,296] name[297,304] .[304,305] name[305,308] ([308,309] name[309,316] ([316,317] )[317,318] ,[318,319] name[320,327] ([327,328] )[328,329] ,[329,330] name[331,334] .[334,335] name[335,339] ([339,340] )[340,341] )[341,342] ;[342,343] end=344
```

## parses: tree

```
Program[0,344] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="flag"
      init: Literal[11,12] value=1 raw="1"
  body[1]: VariableDeclaration[14,27] kind="var"
    declarations: VariableDeclarator[18,26]
      id: Identifier[18,21] name="log"
      init: ArrayExpression[24,26]
  body[2]: FunctionDeclaration[28,80]
    id: Identifier[37,41] name="load"
    body: BlockStatement[44,80]
      body[0]: ExpressionStatement[47,64]
        expression: CallExpression[47,63]
          callee: MemberExpression[47,55]
            object: Identifier[47,50] name="log"
            property: Identifier[51,55] name="push"
          arguments: Literal[56,62] value="load" raw="\"load\""
      body[1]: ReturnStatement[66,78]
        argument: Literal[73,77] raw="null"
  body[3]: FunctionDeclaration[81,188]
    id: Identifier[90,97] name="missing"
    body: BlockStatement[100,188]
      body[0]: VariableDeclaration[103,124] kind="const"
        declarations: VariableDeclarator[109,123]
          id: Identifier[109,114] name="value"
          init: CallExpression[117,123]
            callee: Identifier[117,121] name="load"
      body[1]: ReturnStatement[126,186]
        argument: LogicalExpression[133,185] operator="||"
          left: BinaryExpression[133,167] operator="==="
            left: Identifier[133,138] name="value"
            right: ConditionalExpression[144,166]
              test: Identifier[144,148] name="flag"
              consequent: UnaryExpression[151,157] prefix operator="void"
                argument: Literal[156,157] value=0 raw="0"
              alternate: UnaryExpression[160,166] prefix operator="void"
                argument: Literal[165,166] value=0 raw="0"
          right: BinaryExpression[171,185] operator="==="
            left: Identifier[171,176] name="value"
            right: Literal[181,185] raw="null"
  body[4]: FunctionDeclaration[189,296]
    id: Identifier[198,205] name="present"
    body: BlockStatement[208,296]
      body[0]: VariableDeclaration[211,232] kind="const"
        declarations: VariableDeclarator[217,231]
          id: Identifier[217,222] name="value"
          init: CallExpression[225,231]
            callee: Identifier[225,229] name="load"
      body[1]: ReturnStatement[234,294]
        argument: LogicalExpression[241,293] operator="&&"
          left: BinaryExpression[241,275] operator="!=="
            left: Identifier[241,246] name="value"
            right: ConditionalExpression[252,274]
              test: Identifier[252,256] name="flag"
              consequent: UnaryExpression[259,265] prefix operator="void"
                argument: Literal[264,265] value=0 raw="0"
              alternate: UnaryExpression[268,274] prefix operator="void"
                argument: Literal[273,274] value=0 raw="0"
          right: BinaryExpression[279,293] operator="!=="
            left: Identifier[279,284] name="value"
            right: Literal[289,293] raw="null"
  body[5]: ExpressionStatement[297,343]
    expression: CallExpression[297,342]
      callee: MemberExpression[297,308]
        object: Identifier[297,304] name="console"
        property: Identifier[305,308] name="log"
      arguments[0]: CallExpression[309,318]
        callee: Identifier[309,316] name="missing"
      arguments[1]: CallExpression[320,329]
        callee: Identifier[320,327] name="present"
      arguments[2]: CallExpression[331,341]
        callee: MemberExpression[331,339]
          object: Identifier[331,334] name="log"
          property: Identifier[335,339] name="join"
```

## prints {"mode":"beautify"}: code

```
var flag = 1;
var log = [];
function load() {
  log.push("load");
  return null;
}
function missing() {
  const value = load();
  return value === (flag ? void 0 : void 0) || value === null;
}
function present() {
  const value = load();
  return value !== (flag ? void 0 : void 0) && value !== null;
}
console.log(missing(), present(), log.join());
```

## prints {"mode":"minify"}: code

```
var flag=1;var log=[];function load(){log.push("load");return null}function missing(){const value=load();return value===(flag?void 0:void 0)||value===null}function present(){const value=load();return value!==(flag?void 0:void 0)&&value!==null}console.log(missing(),present(),log.join());
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
var flag=1,log=[];function load(){return log.push("load"),null}function missing(){let value=load();return value===(flag,void 0)||value===null}function present(){let value=load();return value!==(flag,void 0)&&value!==null}console.log(missing(),present(),log.join());
```

## prints {"mode":"copy"}: code

```
var flag = 1;
var log = [];
function load() {
	log.push("load");
	return null;
}
function missing() {
	const value = load();
	return value === (flag ? void 0 : void 0) || value === null;
}
function present() {
	const value = load();
	return value !== (flag ? void 0 : void 0) && value !== null;
}
console.log(missing(), present(), log.join());

```
