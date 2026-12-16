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
```

## prints {"mode":"minify"}: code

```
it("should load the component from container",()=>import("./App").then(App=>{App()}));stats.toString({all:false,errors:true,errorDetails:true,errorStacks:true});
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

```

## tokenizes: tokens

```
name[0,2] ([2,3] string[3,45|4,44]="should load the component from container" ,[45,46] ([47,48] )[48,49] =>[50,52] {[53,54] return[56,62] import[63,69] ([69,70] string[70,77|71,76]="./App" )[77,78] .[78,79] name[79,83] ([83,84] ([84,85] name[85,88] )[88,89] =>[90,92] {[93,94] name[97,100] ([100,101] )[101,102] ;[102,103] }[105,106] )[106,107] ;[107,108] }[109,110] )[110,111] ;[111,112] name[114,119] .[119,120] name[120,128] ([128,129] comment[131,153|133,151|131,133]/* ([154,155] {[155,156] name[159,162] :[162,163] false[164,169] ,[169,170] name[173,179] :[179,180] true[181,185] ,[185,186] name[189,201] :[201,202] true[203,207] ,[207,208] name[211,222] :[222,223] true[224,228] }[230,231] )[231,232] )[233,234] ;[234,235] end=236
```

## parses: tree

```
Program[0,236] sourceType="module"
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
```
