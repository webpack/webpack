## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,14] =[15,16] num[17,18] ;[18,19] name[20,25] </>/<=/>=[26,27] num[28,29] ;[29,30] name[31,36] ++/--[36,38] )[38,39] {[40,41] if[43,45] ([46,47] name[47,52] ==/!=/===/!==[53,56] num[57,58] )[58,59] {[60,61] name[64,71] .[71,72] name[72,75] ([75,76] name[76,81] )[81,82] ;[82,83] continue[86,94] ;[94,95] }[97,98] function[100,108] name[109,113] ([113,114] )[114,115] {[116,117] }[117,118] name[120,124] ([124,125] )[125,126] ;[126,127] }[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body: ForStatement[0,129]
    init: VariableDeclaration[5,18] kind="var"
      declarations: VariableDeclarator[9,18]
        id: Identifier[9,14] name="index"
        init: Literal[17,18] value=0 raw="0"
    test: BinaryExpression[20,29] operator="<"
      left: Identifier[20,25] name="index"
      right: Literal[28,29] value=3 raw="3"
    update: UpdateExpression[31,38] operator="++"
      argument: Identifier[31,36] name="index"
    body: BlockStatement[40,129]
      body[0]: IfStatement[43,98]
        test: BinaryExpression[47,58] operator="==="
          left: Identifier[47,52] name="index"
          right: Literal[57,58] value=1 raw="1"
        consequent: BlockStatement[60,98]
          body[0]: ExpressionStatement[64,83]
            expression: CallExpression[64,82]
              callee: MemberExpression[64,75]
                object: Identifier[64,71] name="console"
                property: Identifier[72,75] name="log"
              arguments: Identifier[76,81] name="index"
          body[1]: ContinueStatement[86,95]
      body[1]: FunctionDeclaration[100,118]
        id: Identifier[109,113] name="gone"
        body: BlockStatement[116,118]
      body[2]: ExpressionStatement[120,127]
        expression: CallExpression[120,126]
          callee: Identifier[120,124] name="gone"
```

## prints {"mode":"beautify"}: code

```
for (var index = 0; index < 3; index++) {
  if (index === 1) {
    console.log(index);
    continue;
  }
  function gone() {}
  gone();
}
```

## prints {"mode":"minify"}: code

```
for(var index=0;index<3;index++){if(index===1){console.log(index);continue}function gone(){}gone()}
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
for(var index=0;index<3;index++)index===1&&console.log(index);
```

## prints {"mode":"copy"}: code

```
for (var index = 0; index < 3; index++) {
	if (index === 1) {
		console.log(index);
		continue;
	}
	function gone() {}
	gone();
}

```
