## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,28] =[29,30] {[31,32] }[32,33] ;[33,34] name[36,44] .[44,45] name[45,49] =[50,51] ([52,53] )[53,54] =>[55,57] name[58,62] ;[62,63] name[65,72] .[72,73] name[73,76] ([76,77] typeof[77,83] name[84,92] .[92,93] name[93,97] ([97,98] )[98,99] )[99,100] ;[100,101] const[103,108] name[109,115] =[116,117] {[118,119] name[120,125] :[125,126] string[127,136|128,135]="Revenue" ,[136,137] name[138,149] :[149,150] string[151,159|152,158]="review" }[160,161] ;[161,162] function[164,172] name[173,177] ([177,178] )[178,179] {[180,181] return[184,190] [[191,192] name[192,198] .[198,199] name[199,204] ,[204,205] name[206,212] .[212,213] name[213,224] ,[224,225] name[226,232] .[232,233] name[233,244] ][244,245] ;[245,246] }[248,249] name[251,258] .[258,259] name[259,262] ([262,263] name[263,267] ([267,268] )[268,269] )[269,270] ;[270,271] }[272,273] )[273,274] ([274,275] )[275,276] ;[276,277] end=278
```

## parses: tree

```
Program[0,278] sourceType="module"
  body: ExpressionStatement[0,277]
    expression: CallExpression[0,276]
      callee: FunctionExpression[1,273]
        body: BlockStatement[13,273]
          body[0]: VariableDeclaration[16,34] kind="var"
            declarations: VariableDeclarator[20,33]
              id: Identifier[20,28] name="exported"
              init: ObjectExpression[31,33]
          body[1]: ExpressionStatement[36,63]
            expression: AssignmentExpression[36,62] operator="="
              left: MemberExpression[36,49]
                object: Identifier[36,44] name="exported"
                property: Identifier[45,49] name="read"
              right: ArrowFunctionExpression[52,62] expression
                body: Identifier[58,62] name="read"
          body[2]: ExpressionStatement[65,101]
            expression: CallExpression[65,100]
              callee: MemberExpression[65,76]
                object: Identifier[65,72] name="console"
                property: Identifier[73,76] name="log"
              arguments: UnaryExpression[77,99] prefix operator="typeof"
                argument: CallExpression[84,99]
                  callee: MemberExpression[84,97]
                    object: Identifier[84,92] name="exported"
                    property: Identifier[93,97] name="read"
          body[3]: VariableDeclaration[103,162] kind="const"
            declarations: VariableDeclarator[109,161]
              id: Identifier[109,115] name="labels"
              init: ObjectExpression[118,161]
                properties[0]: Property[120,136] kind="init"
                  key: Identifier[120,125] name="title"
                  value: Literal[127,136] value="Revenue" raw="\"Revenue\""
                properties[1]: Property[138,159] kind="init"
                  key: Identifier[138,149] name="recordLabel"
                  value: Literal[151,159] value="review" raw="\"review\""
          body[4]: FunctionDeclaration[164,249]
            id: Identifier[173,177] name="read"
            body: BlockStatement[180,249]
              body: ReturnStatement[184,246]
                argument: ArrayExpression[191,245]
                  elements[0]: MemberExpression[192,204]
                    object: Identifier[192,198] name="labels"
                    property: Identifier[199,204] name="title"
                  elements[1]: MemberExpression[206,224]
                    object: Identifier[206,212] name="labels"
                    property: Identifier[213,224] name="recordLabel"
                  elements[2]: MemberExpression[226,244]
                    object: Identifier[226,232] name="labels"
                    property: Identifier[233,244] name="recordLabel"
          body[5]: ExpressionStatement[251,271]
            expression: CallExpression[251,270]
              callee: MemberExpression[251,262]
                object: Identifier[251,258] name="console"
                property: Identifier[259,262] name="log"
              arguments: CallExpression[263,269]
                callee: Identifier[263,267] name="read"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var exported = {};
    exported.read = () => read;
    console.log(typeof exported.read());
    const labels = { title: "Revenue", recordLabel: "review" };
    function read() {
      return [labels.title, labels.recordLabel, labels.recordLabel];
    }
    console.log(read());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var exported={};exported.read=()=>read;console.log(typeof exported.read());const labels={title:"Revenue",recordLabel:"review"};function read(){return[labels.title,labels.recordLabel,labels.recordLabel]}console.log(read())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var exported={};exported.read=()=>read,console.log(typeof exported.read());let labels={title:"Revenue",recordLabel:"review"};function read(){return[labels.title,labels.recordLabel,labels.recordLabel]}console.log(read())}();
```

## prints {"mode":"minify","compress":{"unsafeDeadZone":true},"mangle":false}: code

```
!function(){var exported={};exported.read=()=>read,console.log(typeof exported.read());function read(){return["Revenue","review","review"]}console.log(read())}();
```

## prints {"mode":"copy"}: code

```
(function () {
	var exported = {};
	exported.read = () => read;
	console.log(typeof exported.read());
	const labels = { title: "Revenue", recordLabel: "review" };
	function read() {
		return [labels.title, labels.recordLabel, labels.recordLabel];
	}
	console.log(read());
})();

```
