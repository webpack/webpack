## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,28] ,[28,29] name[30,33] )[33,34] {[35,36] ([38,39] class[39,44] name[45,46] extends[47,54] ([55,56] class[59,64] {[65,66] name[70,76] {[77,78] name[83,86] ([86,87] name[87,88] )[88,89] ;[89,90] }[94,95] }[98,99] )[101,102] {[103,104] }[104,105] )[105,106] ;[106,107] }[108,109] try[110,113] {[114,115] name[117,120] ([120,121] num[121,122] ,[122,123] function[124,132] ([133,134] name[134,139] )[139,140] {[141,142] name[145,148] .[148,149] name[149,153] ([153,154] name[154,159] )[159,160] ;[160,161] }[163,164] )[164,165] ;[165,166] }[167,168] catch[169,174] ([175,176] name[176,181] )[181,182] {[183,184] name[186,189] .[189,190] name[190,194] ([194,195] name[195,200] .[200,201] name[201,205] )[205,206] ;[206,207] }[208,209] name[210,217] .[217,218] name[218,221] ([221,222] name[222,225] .[225,226] name[226,230] ([230,231] )[231,232] )[232,233] ;[233,234] end=235
```

## parses: tree

```
Program[0,235] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,109]
    id: Identifier[23,26] name="run"
    params[0]: Identifier[27,28] name="C"
    params[1]: Identifier[30,33] name="use"
    body: BlockStatement[35,109]
      body: ExpressionStatement[38,107]
        expression: ClassExpression[39,105]
          id: Identifier[45,46] name="C"
          superClass: ClassExpression[59,99]
            body: ClassBody[65,99]
              body: StaticBlock[70,95]
                body: ExpressionStatement[83,90]
                  expression: CallExpression[83,89]
                    callee: Identifier[83,86] name="use"
                    arguments: Identifier[87,88] name="C"
          body: ClassBody[103,105]
  body[2]: TryStatement[110,209]
    block: BlockStatement[114,168]
      body: ExpressionStatement[117,166]
        expression: CallExpression[117,165]
          callee: Identifier[117,120] name="run"
          arguments[0]: Literal[121,122] value=1 raw="1"
          arguments[1]: FunctionExpression[124,164]
            params: Identifier[134,139] name="value"
            body: BlockStatement[141,164]
              body: ExpressionStatement[145,161]
                expression: CallExpression[145,160]
                  callee: MemberExpression[145,153]
                    object: Identifier[145,148] name="log"
                    property: Identifier[149,153] name="push"
                  arguments: Identifier[154,159] name="value"
    handler: CatchClause[169,209]
      param: Identifier[176,181] name="error"
      body: BlockStatement[183,209]
        body: ExpressionStatement[186,207]
          expression: CallExpression[186,206]
            callee: MemberExpression[186,194]
              object: Identifier[186,189] name="log"
              property: Identifier[190,194] name="push"
            arguments: MemberExpression[195,205]
              object: Identifier[195,200] name="error"
              property: Identifier[201,205] name="name"
  body[3]: ExpressionStatement[210,234]
    expression: CallExpression[210,233]
      callee: MemberExpression[210,221]
        object: Identifier[210,217] name="console"
        property: Identifier[218,221] name="log"
      arguments: CallExpression[222,232]
        callee: MemberExpression[222,230]
          object: Identifier[222,225] name="log"
          property: Identifier[226,230] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(C, use) {
  (
    class C extends class {
      static {
        use(C);
      }
    } {}
  );
}
try {
  run(
    1,
    function(value) {
      log.push(value);
    }
  );
} catch (error) {
  log.push(error.name);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function run(C,use){(class C extends class{static{use(C)}}{})}try{run(1,function(value){log.push(value)})}catch(error){log.push(error.name)}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function run(C,use){(class C extends class{static{use(C)}}{})}try{run(1,function(value){log.push(value)})}catch(error){log.push(error.name)}console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function run(C,use){(class C extends class{static{use(C)}}{})}try{run(1,function(value){log.push(value)})}catch(error){log.push(error.name)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function run(C, use) {
	(class C extends (
		class {
			static {
				use(C);
			}
		}
	) {});
}
try {
	run(1, function (value) {
		log.push(value);
	});
} catch (error) {
	log.push(error.name);
}
console.log(log.join());

```
