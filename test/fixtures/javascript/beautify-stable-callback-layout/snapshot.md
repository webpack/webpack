## prints {"mode":"beautify"}: code

```
it(
  "should load the component from container",
  () => import("./App").then((App) => {
    App();
  })
);

stats.toString({
  all: false,
  errors: true,
  errorDetails: true,
  errorStacks: true,
});
(
  function (global, factory) {
    global.result = factory();
  }
)(this, function () {
  var value;
  return value;
});
```

## prints {"mode":"beautify","printWidth":30,"source":"input.js"}: code

```
it(
  "should load the component from container",
  () => import("./App").then((
    App
  ) => {
    App();
  })
);

stats.toString({
  all: false,
  errors: true,
  errorDetails: true,
  errorStacks: true,
});
(
  function (global, factory) {
    global.result = factory();
  }
)(this, function () {
  var value;
  return value;
});
```

## prints {"mode":"beautify","printWidth":30,"format":{"comments":"all","preserveAnnotations":true}}: code

```
it(
  "should load the component from container",
  () => import("./App").then((
    App
  ) => {
    App();
  })
);

stats.toString(
  /** @type {Options} */{
    all: false,
    errors: true,
    errorDetails: true,
    errorStacks: true,
  }
);
//! library
//! @license MIT
(
  function (global, factory) {
    global.result = factory();
  }
)(this, function () {
  var value;
  //! retained factory comment
  return value;
});
```

## prints {"mode":"minify"}: code

```
it("should load the component from container",()=>import("./App").then(App=>{App()}));stats.toString({all:false,errors:true,errorDetails:true,errorStacks:true});(function(global,factory){global.result=factory()})(this,function(){var value;return value});
```

## prints {"mode":"copy"}: code

```
it("should load the component from container", () => {
	return import("./App").then((App) => {
		App();
	});
});

stats.toString(
	/** @type {Options} */ ({
		all: false,
		errors: true,
		errorDetails: true,
		errorStacks: true
	})
);

//! library
//! @license MIT
;(function (global, factory) {
	global.result = factory();
})(this, function () {
	var value;
	//! retained factory comment
	return value;
});

```

## tokenizes: tokens

```
name[0,2] ([2,3] string[3,45|4,44]="should load the component from container" ,[45,46] ([47,48] )[48,49] =>[50,52] {[53,54] return[56,62] import[63,69] ([69,70] string[70,77|71,76]="./App" )[77,78] .[78,79] name[79,83] ([83,84] ([84,85] name[85,88] )[88,89] =>[90,92] {[93,94] name[97,100] ([100,101] )[101,102] ;[102,103] }[105,106] )[106,107] ;[107,108] }[109,110] )[110,111] ;[111,112] name[114,119] .[119,120] name[120,128] ([128,129] comment[131,153|133,151|131,133]/* ([154,155] {[155,156] name[159,162] :[162,163] false[164,169] ,[169,170] name[173,179] :[179,180] true[181,185] ,[185,186] name[189,201] :[201,202] true[203,207] ,[207,208] name[211,222] :[222,223] true[224,228] }[230,231] )[231,232] )[233,234] ;[234,235] comment[237,248|239,248|237,239]// comment[249,265|251,265|249,251]// ;[266,267] ([267,268] function[268,276] ([277,278] name[278,284] ,[284,285] name[286,293] )[293,294] {[295,296] name[298,304] .[304,305] name[305,311] =[312,313] name[314,321] ([321,322] )[322,323] ;[323,324] }[325,326] )[326,327] ([327,328] this[328,332] ,[332,333] function[334,342] ([343,344] )[344,345] {[346,347] var[349,352] name[353,358] ;[358,359] comment[361,389|363,389|361,363]// return[391,397] name[398,403] ;[403,404] }[405,406] )[406,407] ;[407,408] end=409
```

## parses: tree

```
Program[0,409] sourceType="module"
  body[0]: ExpressionStatement[0,112]
    expression: CallExpression[0,111]
      callee: Identifier[0,2] name="it"
      arguments[0]: Literal[3,45] value="should load the component from container" raw="\"should load the component from container\""
      arguments[1]: ArrowFunctionExpression[47,110]
        body: BlockStatement[53,110]
          body: ReturnStatement[56,108]
            argument: CallExpression[63,107]
              callee: MemberExpression[63,83]
                object: ImportExpression[63,78]
                  source: Literal[70,77] value="./App" raw="\"./App\""
                property: Identifier[79,83] name="then"
              arguments: ArrowFunctionExpression[84,106]
                params: Identifier[85,88] name="App"
                body: BlockStatement[93,106]
                  body: ExpressionStatement[97,103]
                    expression: CallExpression[97,102]
                      callee: Identifier[97,100] name="App"
  body[1]: ExpressionStatement[114,235]
    expression: CallExpression[114,234]
      callee: MemberExpression[114,128]
        object: Identifier[114,119] name="stats"
        property: Identifier[120,128] name="toString"
      arguments: ObjectExpression[155,231]
        properties[0]: Property[159,169] kind="init"
          key: Identifier[159,162] name="all"
          value: Literal[164,169] value=false raw="false"
        properties[1]: Property[173,185] kind="init"
          key: Identifier[173,179] name="errors"
          value: Literal[181,185] value=true raw="true"
        properties[2]: Property[189,207] kind="init"
          key: Identifier[189,201] name="errorDetails"
          value: Literal[203,207] value=true raw="true"
        properties[3]: Property[211,228] kind="init"
          key: Identifier[211,222] name="errorStacks"
          value: Literal[224,228] value=true raw="true"
  body[2]: EmptyStatement[266,267]
  body[3]: ExpressionStatement[267,408]
    expression: CallExpression[267,407]
      callee: FunctionExpression[268,326]
        params[0]: Identifier[278,284] name="global"
        params[1]: Identifier[286,293] name="factory"
        body: BlockStatement[295,326]
          body: ExpressionStatement[298,324]
            expression: AssignmentExpression[298,323] operator="="
              left: MemberExpression[298,311]
                object: Identifier[298,304] name="global"
                property: Identifier[305,311] name="result"
              right: CallExpression[314,323]
                callee: Identifier[314,321] name="factory"
      arguments[0]: ThisExpression[328,332]
      arguments[1]: FunctionExpression[334,406]
        body: BlockStatement[346,406]
          body[0]: VariableDeclaration[349,359] kind="var"
            declarations: VariableDeclarator[353,358]
              id: Identifier[353,358] name="value"
          body[1]: ReturnStatement[391,404]
            argument: Identifier[398,403] name="value"
```

## prints {"mode":"beautify","compress":false,"mangle":false,"format":{"beautify":true}}: code

```
it(
  "should load the component from container",
  () => import("./App").then((App) => {
    App();
  })
);

stats.toString({
  all: false,
  errors: true,
  errorDetails: true,
  errorStacks: true,
});
//! library
//! @license MIT
(
  function (global, factory) {
    global.result = factory();
  }
)(this, function () {
  var value;
  //! retained factory comment
  return value;
});
```
