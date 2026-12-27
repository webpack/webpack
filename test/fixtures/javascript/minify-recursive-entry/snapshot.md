## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] num[11,12] ,[12,13] name[14,19] =[20,21] num[22,23] ;[23,24] ([25,26] function[26,34] ([35,36] )[36,37] {[38,39] function[41,49] name[50,55] ([55,56] name[56,61] )[61,62] {[63,64] name[67,76] ([76,77] )[77,78] ;[78,79] ++/--[82,84] name[84,88] </>/<=/>=[89,91] num[92,93] &&[94,96] name[97,102] ([102,103] {[103,104] }[104,105] )[105,106] ;[106,107] }[109,110] name[112,117] ([117,118] name[118,123] ++/--[123,125] )[125,126] ;[126,127] function[129,137] name[138,147] ([147,148] )[148,149] {[150,151] name[154,159] ++/--[159,161] ;[161,162] }[164,165] }[166,167] )[167,168] ([168,169] )[169,170] ;[170,171] name[172,179] .[179,180] name[180,183] ([183,184] name[184,189] )[189,190] ;[190,191] end=192
```

## parses: tree

```
Program[0,192] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="var"
    declarations[0]: VariableDeclarator[4,12]
      id: Identifier[4,8] name="left"
      init: Literal[11,12] value=2 raw="2"
    declarations[1]: VariableDeclarator[14,23]
      id: Identifier[14,19] name="count"
      init: Literal[22,23] value=1 raw="1"
  body[1]: ExpressionStatement[25,171]
    expression: CallExpression[25,170]
      callee: FunctionExpression[26,167]
        body: BlockStatement[38,167]
          body[0]: FunctionDeclaration[41,110]
            id: Identifier[50,55] name="visit"
            params: Identifier[56,61] name="count"
            body: BlockStatement[63,110]
              body[0]: ExpressionStatement[67,79]
                expression: CallExpression[67,78]
                  callee: Identifier[67,76] name="increment"
              body[1]: ExpressionStatement[82,107]
                expression: LogicalExpression[82,106] operator="&&"
                  left: BinaryExpression[82,93] operator=">="
                    left: UpdateExpression[82,88] prefix operator="--"
                      argument: Identifier[84,88] name="left"
                    right: Literal[92,93] value=0 raw="0"
                  right: CallExpression[97,106]
                    callee: Identifier[97,102] name="visit"
                    arguments: ObjectExpression[103,105]
          body[1]: ExpressionStatement[112,127]
            expression: CallExpression[112,126]
              callee: Identifier[112,117] name="visit"
              arguments: UpdateExpression[118,125] operator="++"
                argument: Identifier[118,123] name="count"
          body[2]: FunctionDeclaration[129,165]
            id: Identifier[138,147] name="increment"
            body: BlockStatement[150,165]
              body: ExpressionStatement[154,162]
                expression: UpdateExpression[154,161] operator="++"
                  argument: Identifier[154,159] name="count"
  body[2]: ExpressionStatement[172,191]
    expression: CallExpression[172,190]
      callee: MemberExpression[172,183]
        object: Identifier[172,179] name="console"
        property: Identifier[180,183] name="log"
      arguments: Identifier[184,189] name="count"
```

## prints {"mode":"beautify"}: code

```
var left = 2, count = 1;
(
  function () {
    function visit(count) {
      increment();
      --left >= 0 && visit({});
    }
    visit(count++);
    function increment() {
      count++;
    }
  }
)();
console.log(count);
```

## prints {"mode":"minify"}: code

```
var left=2,count=1;(function(){function visit(count){increment();--left>=0&&visit({})}visit(count++);function increment(){count++}})();console.log(count);
```

## prints {"mode":"minify","compress":{"defaults":false,"inline":true,"reduce_vars":true,"unused":true},"mangle":false,"module":false}: code

```
var left=2,count=1;!function visit(){count++;--left>=0&&visit({})}(count++);console.log(count);
```

## prints {"mode":"copy"}: code

```
var left = 2, count = 1;
(function () {
	function visit(count) {
		increment();
		--left >= 0 && visit({});
	}
	visit(count++);
	function increment() {
		count++;
	}
})();
console.log(count);

```
